"use client";

import { useAuth } from "@clerk/nextjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadReportSession } from "@/lib/home/reportSession";
import { readStoredReportId } from "@/lib/stitch/hubPaths";

type UseClientReportIdOptions = {
  urlHint?: string;
  /** 로그인 사용자 — localStorage 없을 때 서버 resume으로 복구 (브라우저 변경 대응) */
  recoverFromServer?: boolean;
  logContext?: string;
};

/**
 * reportId는 마운트 후에만 확정. 첫 렌더는 항상 "".
 * ready=true 이후에만 데이터 fetch 시작.
 *
 * 로그인 사용자: URL/localStorage 힌트는 resume에만 전달하고,
 * 서버 canonical reportId를 SSOT로 사용한다.
 */
export function useClientReportId({
  urlHint = "",
  recoverFromServer = true,
  logContext = "client-report-id",
}: UseClientReportIdOptions = {}) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [reportId, setReportId] = useState("");
  const [ready, setReady] = useState(false);
  const [recovering, setRecovering] = useState(false);
  /** Signed in, but the profile lookup itself failed (not "no profile"). */
  const [lookupFailed, setLookupFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // Ref so a new getToken identity never re-runs the lookup effect.
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;

  useEffect(() => {
    let cancelled = false;

    async function resolve() {
      if (!isLoaded) return;

      const hint = urlHint.trim();
      const stored = readStoredReportId();
      const effectiveHint = hint || stored || undefined;

      if (recoverFromServer && isSignedIn) {
        if (!cancelled) setRecovering(true);
        let session = await loadReportSession({
          urlHint: effectiveHint,
          context: logContext,
          hydrate: false,
          // URL 힌트가 있으면 캐시를 우회해 canonical 재확정
          forceRefresh: Boolean(hint),
        });
        // Lookup failed while signed in: usually a 401 on a stale login token
        // (phone back from background). Force Clerk to issue a fresh one, retry once.
        if (session.source === "failed" && !cancelled) {
          try {
            await getTokenRef.current({ skipCache: true });
          } catch {
            /* the retry below reports the failure */
          }
          if (cancelled) return;
          session = await loadReportSession({
            urlHint: effectiveHint,
            context: logContext,
            hydrate: false,
            forceRefresh: true,
          });
        }
        if (!cancelled) {
          if (session.reportId && typeof window !== "undefined") {
            try { localStorage.setItem("reportId", session.reportId); } catch {}
          }
          setReportId(session.reportId);
          setLookupFailed(session.source === "failed");
          setRecovering(false);
          setReady(true);
        }
        return;
      }

      if (hint) {
        if (!cancelled) {
          if (typeof window !== "undefined") {
            try { localStorage.setItem("reportId", hint); } catch {}
          }
          setReportId(hint);
          setReady(true);
        }
        return;
      }

      if (stored) {
        if (!cancelled) {
          setReportId(stored);
          setReady(true);
        }
        return;
      }

      if (!cancelled) setReady(true);
    }

    void resolve();
    return () => {
      cancelled = true;
    };
    // attempt: bumped by retry() to run the lookup again.
  }, [urlHint, isLoaded, isSignedIn, recoverFromServer, logContext, attempt]);

  const retry = useCallback(() => {
    setLookupFailed(false);
    setReady(false);
    setAttempt((n) => n + 1);
  }, []);

  return { reportId, ready, recovering, lookupFailed, retry };
}
