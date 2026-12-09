"use client";

import { continueHref } from "@/lib/auth/returnPath";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useClerk } from "@clerk/nextjs";
import StitchSurveyShell from "@/components/survey/StitchSurveyShell";
import type { RelationshipListItem } from "@/components/relationship/RelationshipCard";
import RelationHubBanner, {
  dismissBanner,
  readBannerDismissed,
} from "@/components/relationship/hub/RelationHubBanner";
import FriendStoryRow from "@/components/relationship/hub/FriendStoryRow";
import HubSectionHeading from "@/components/relationship/hub/HubSectionHeading";
import RelationshipMapSection from "@/components/relationship/map/RelationshipMapSection";
import RelationHubActionButtons from "@/components/relationship/hub/RelationHubActionButtons";
import HubAnalysisSection from "@/components/relationship/hub/HubAnalysisSection";
import RenameFriendDialog from "@/components/relationship/hub/RenameFriendDialog";
import RemoveFriendDialog from "@/components/relationship/hub/RemoveFriendDialog";
import StitchKindPickerSheet from "@/components/relationship/hub/StitchKindPickerSheet";
import AddFriendSheet from "@/components/relationship/hub/AddFriendSheet";
import ConnectionRequestsPanel from "@/components/relationship/hub/ConnectionRequestsPanel";
import RelationshipDiscoveryCard, {
  type DiscoveryItem,
} from "@/components/relationship/hub/RelationshipDiscoveryCard";
import ConnectionSuccessModal from "@/components/relationship/ConnectionSuccessModal";
import SentRequestsSheet from "@/components/relationship/hub/SentRequestsSheet";
import FriendsListSheet from "@/components/relationship/hub/FriendsListSheet";
import AllAnalysisSheet from "@/components/relationship/hub/AllAnalysisSheet";
import RelationAnalyzeNavOverlay from "@/components/relationship/hub/RelationAnalyzeNavOverlay";
import NoticeDialog from "@/components/common/NoticeDialog";
import FriendAddGateDialog, { FriendAddGateContent } from "@/components/relationship/hub/FriendAddGate";
import {
  friendAddReturnPath,
  selfProfileStepPath,
  type FriendAddReadiness,
} from "@/lib/relationship/friendAddReadiness";
import { setSelfProfileReturn } from "@/lib/relationship/selfProfileReturn";
import FadeInContent from "@/components/ui/stitch/FadeInContent";
import {
  FriendStoryRowSkeleton,
  HubAnalysisListSkeleton,
  RelationHubActionSkeleton,
} from "@/components/ui/stitch/StitchSkeleton";
import { useClientReportId } from "@/lib/hooks/useClientReportId";
import { useDockOverlayLock } from "@/lib/hooks/useDockOverlayLock";
import { relationshipHubRoute, relationshipDetailRoute } from "@/constants/routes";
import { clearLegacyHubDisplayNames } from "@/lib/relationship/hubDisplayName";
import {
  fetchHubAnalysisFeed,
  type HubAnalysisFeedItem,
} from "@/lib/relationship/hubAnalysisFeed";
import { filterHubFriendList } from "@/lib/relationship/hubFriendList";
import { hubItemKey } from "@/lib/relationship/hubItemKey";
import { buildRelationshipAnalyzeUrl } from "@/lib/relationship/hubNavigation";
import type { AnalysisSurface } from "@/lib/relationship/analysisSurface";
import type { FamilyPerspective } from "@/lib/relationship/hubNavigation";
import type { FamilyParentRole } from "@/lib/relationship/familyParent/types";
import { buildInviteUrl, copyInviteLink } from "@/lib/relationship/inviteShare";
import { useClerkReady } from "@/lib/clerk/useClerkReady";
import { setRelationHubDockLocked } from "@/lib/stitch/relationHubDockLock";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const ANALYSIS_PREVIEW_LIMIT = 5;
const ANALYSIS_PAGE_STEP = 10;
const ANALYSIS_MAX_TARGETS = 20;

export default function RelationHubDashboard() {
  const router = useRouter();
  const { messages, href: localize, locale } = useLocale();
  const { openSignIn } = useClerk();
  const { isSignedIn } = useClerkReady();
  const searchParams = useSearchParams();
  const urlMyReportHint =
    searchParams.get("myReportId")?.trim() ||
    searchParams.get("reportId")?.trim() ||
    "";
  const hubSection = searchParams.get("section")?.trim() ?? "";
  // Relationship Discovery Flow V1: a relationship_report_id to focus in
  // the Relation Map on load -- arrives via the "우리 관계 발견하기" CTA
  // (ConnectionSuccessModal, right after A's own signup completes). A
  // discovery card's own "확인하기" click (below) sets
  // discoveryFocusOverride instead of navigating, since the user is
  // already on this page.
  const urlFocusRelationshipReportId = searchParams.get("focus")?.trim() || "";
  const {
    reportId: hubReportId,
    ready: reportIdReady,
    recovering,
    lookupFailed,
    retry: retryReportLookup,
  } = useClientReportId({
    urlHint: urlMyReportHint,
    logContext: "relationships-hub",
    recoverFromServer: true,
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [items, setItems] = useState<RelationshipListItem[]>([]);
  const [inviteBusy, setInviteBusy] = useState(false);
  const [manualBusy, setManualBusy] = useState(false);
  const [deleteBusyId, setDeleteBusyId] = useState<string | null>(null);
  const [freshInviteToken, setFreshInviteToken] = useState<string | null>(null);
  const [mapRefreshKey, setMapRefreshKey] = useState(0);
  const [connectedFriendName, setConnectedFriendName] = useState<string | null>(null);
  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  // Relationship Discovery Flow V1
  const [discoveries, setDiscoveries] = useState<DiscoveryItem[]>([]);
  const [discoveryBusyId, setDiscoveryBusyId] = useState<string | null>(null);
  const [discoveryFocusOverride, setDiscoveryFocusOverride] = useState<string | null>(null);
  const focusRelationshipReportId =
    discoveryFocusOverride ?? (urlFocusRelationshipReportId || null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteBusyId, setFavoriteBusyId] = useState<string | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [renameTarget, setRenameTarget] = useState<RelationshipListItem | null>(
    null,
  );
  const [removeTarget, setRemoveTarget] = useState<RelationshipListItem | null>(
    null,
  );
  const [removeBusy, setRemoveBusy] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [kindPickerTarget, setKindPickerTarget] =
    useState<RelationshipListItem | null>(null);
  const [addFriendOpen, setAddFriendOpen] = useState(false);
  const [addFriendTab, setAddFriendTab] = useState<"invite" | "manual">(
    "invite",
  );
  const [sentRequestsOpen, setSentRequestsOpen] = useState(false);
  const [friendsListOpen, setFriendsListOpen] = useState(false);
  const [allAnalysisOpen, setAllAnalysisOpen] = useState(false);
  const [analysisPreview, setAnalysisPreview] = useState<HubAnalysisFeedItem[]>(
    [],
  );
  const [analysisAll, setAnalysisAll] = useState<HubAnalysisFeedItem[]>([]);
  const [analysisAllLimit, setAnalysisAllLimit] = useState(ANALYSIS_PREVIEW_LIMIT);
  const [analysisHasMore, setAnalysisHasMore] = useState(false);
  const [analysisLoadingMore, setAnalysisLoadingMore] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [waitingItems, setWaitingItems] = useState<RelationshipListItem[]>([]);
  const [sharedWithMe, setSharedWithMe] = useState<HubAnalysisFeedItem[]>([]);
  const [navOverlayPartner, setNavOverlayPartner] = useState<string | null>(
    null,
  );
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  // What the viewer still needs before adding a friend (never a purchase).
  const [readiness, setReadiness] = useState<FriendAddReadiness>({ status: "loading" });
  const [surveyRequired, setSurveyRequired] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);

  // Bottom sheets/dialogs anchor to the same screen region the floating
  // dock does — the dock must hide outright while any of these are open,
  // never just sit dimmed underneath (see dockOverlayLock.ts).
  useDockOverlayLock(
    renameTarget != null ||
      removeTarget != null ||
      kindPickerTarget != null ||
      addFriendOpen ||
      sentRequestsOpen ||
      friendsListOpen ||
      allAnalysisOpen ||
      connectedFriendName != null ||
      navOverlayPartner != null ||
      gateOpen,
  );

  const loadWaiting = useCallback(async (reportIdOverride?: string) => {
    const rid = (reportIdOverride ?? hubReportId).trim();
    if (!rid) {
      setWaitingItems([]);
      return;
    }
    try {
      const res = await fetch(
        `/api/relationship/list?reportId=${encodeURIComponent(rid)}&includeWaiting=true`,
      );
      const data = await res.json();
      if (!res.ok) {
        setWaitingItems([]);
        return;
      }
      const incoming = (data.relationships ?? []) as RelationshipListItem[];
      setWaitingItems(
        incoming.filter((i) => i.row_kind === "outbound_waiting"),
      );
    } catch {
      setWaitingItems([]);
    }
  }, [hubReportId]);

  useEffect(() => {
    clearLegacyHubDisplayNames();
    setBannerVisible(!readBannerDismissed());
  }, []);

  const loadSharedWithMe = useCallback(async () => {
    if (!hubReportId) {
      setSharedWithMe([]);
      return;
    }
    try {
      const res = await fetch(
        `/api/relationship/share/inbox?viewerReportId=${encodeURIComponent(hubReportId)}`,
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSharedWithMe([]);
        return;
      }
      setSharedWithMe((data.items ?? []) as HubAnalysisFeedItem[]);
    } catch {
      setSharedWithMe([]);
    }
  }, [hubReportId]);

  useEffect(() => {
    void loadSharedWithMe();
  }, [loadSharedWithMe]);

  const load = useCallback(
    async (mode: "full" | "silent" = "full", reportIdOverride?: string) => {
      const rid = (reportIdOverride ?? hubReportId).trim();
      if (!rid) {
        setErr(null);
        setItems([]);
        setLoading(false);
        return;
      }
      if (mode === "full") {
        setErr(null);
        setLoading(true);
      }
      try {
        const res = await fetch(
          `/api/relationship/list?reportId=${encodeURIComponent(rid)}${favoritesOnly ? "&favoritesOnly=true" : ""}`,
        );
        const data = await res.json();
        if (!res.ok) {
          if (mode === "full") {
            setErr(data?.error ?? messages.hub.loadFailed);
            setItems([]);
          }
          return;
        }
        const incoming = (data.relationships ?? []) as RelationshipListItem[];
        setItems(incoming);
        if (mode === "silent") setErr(null);
      } finally {
        if (mode === "full") setLoading(false);
      }
    },
    [hubReportId, favoritesOnly],
  );

  useEffect(() => {
    if (!reportIdReady) return;
    void load("full");
  }, [load, reportIdReady, hubReportId]);

  useEffect(() => {
    if (!reportIdReady || recovering || isSignedIn === undefined) return;
    // A failed lookup is not "no profile": the notice below handles it.
    if (lookupFailed) return;
    if (!isSignedIn) {
      setReadiness({ status: "signed_out" });
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(
          `/api/relationship/viewer-readiness?reportId=${encodeURIComponent(hubReportId)}`,
          { headers: { "x-aha-locale": locale }, cache: "no-store" },
        );
        const data = (await res.json().catch(() => null)) as {
          readiness?: FriendAddReadiness;
          surveyRequired?: boolean;
        } | null;
        if (cancelled) return;
        if (res.ok && data?.readiness) {
          setReadiness(data.readiness);
          setSurveyRequired(data.surveyRequired === true);
        } else {
          // Can't tell: don't block (the server still validates on add).
          setReadiness(hubReportId ? { status: "ready", reportId: hubReportId } : { status: "no_profile" });
        }
      } catch {
        if (!cancelled) {
          setReadiness(hubReportId ? { status: "ready", reportId: hubReportId } : { status: "no_profile" });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reportIdReady, recovering, isSignedIn, hubReportId, locale, lookupFailed]);

  /** Opens the add-friend sheet, or the guide for what's missing first. */
  const requestAddFriend = useCallback(() => {
    if (readiness.status === "ready") {
      setAddFriendOpen(true);
      setAddFriendTab("invite");
      return;
    }
    if (readiness.status === "loading") return;
    setGateOpen(true);
  }, [readiness]);

  const gateSignIn = useCallback(() => {
    setGateOpen(false);
    openSignIn?.({ forceRedirectUrl: continueHref(localize(friendAddReturnPath(hubReportId || null))) });
  }, [openSignIn, localize, hubReportId]);

  const gateBuyRelationship = useCallback(() => {
    setGateOpen(false);
    router.push(localize("/pricing?for=relationship"));
  }, [router, localize]);

  const gateFillProfile = useCallback(() => {
    setGateOpen(false);
    if (readiness.status === "no_profile") {
      setSelfProfileReturn(friendAddReturnPath(null));
      router.push(localize("/?start=self"));
      return;
    }
    const step = selfProfileStepPath(readiness, surveyRequired);
    if (!step) return;
    setSelfProfileReturn(friendAddReturnPath(hubReportId || null));
    router.push(localize(step));
  }, [readiness, surveyRequired, hubReportId, router, localize]);

  // canonical reportId가 URL myReportId와 다르면 주소를 맞춰 진입 경로 분기를 없앤다.
  useEffect(() => {
    if (!reportIdReady || recovering || !hubReportId) return;
    const urlId = urlMyReportHint.trim();
    if (urlId === hubReportId) return;
    // Keep the locale (/kr) and the original purpose (?section=add, focus...).
    const q = new URLSearchParams(window.location.search);
    q.set("myReportId", hubReportId);
    router.replace(localize(`${relationshipHubRoute(hubReportId).split("?")[0]}?${q.toString()}`), {
      scroll: false,
    });
  }, [reportIdReady, recovering, hubReportId, urlMyReportHint, router, localize]);

  // ?section=add opens the add-friend sheet exactly once per arrival. The
  // effect below re-runs whenever `loading` flips (every load("full"), e.g.
  // right after a manual add), so without this guard the sheet re-opened
  // behind the success modal and showed up again on "맵에서 보기".
  const sectionAddConsumedRef = useRef(false);
  useEffect(() => {
    if (hubSection !== "add") {
      sectionAddConsumedRef.current = false;
      return;
    }
    if (sectionAddConsumedRef.current || loading || readiness.status === "loading") return;
    const t = window.setTimeout(() => {
      sectionAddConsumedRef.current = true;
      requestAddFriend();
      // Drop the one-shot param so a refresh/back doesn't re-open the sheet.
      const q = new URLSearchParams(window.location.search);
      q.delete("section");
      const qs = q.toString();
      router.replace(`${window.location.pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    }, 280);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hubSection, loading, readiness.status]);

  const relationshipItems = useMemo(
    () => filterHubFriendList(items),
    [items],
  );

  const hubIsEmpty = Boolean(
    reportIdReady &&
      !recovering &&
      !loading &&
      hubReportId &&
      !favoritesOnly &&
      relationshipItems.length === 0,
  );

  useEffect(() => {
    setRelationHubDockLocked(hubIsEmpty);
    return () => setRelationHubDockLocked(false);
  }, [hubIsEmpty]);

  useEffect(() => {
    if (!sentRequestsOpen || !hubReportId) return;
    void loadWaiting();
    const id = window.setInterval(() => void loadWaiting(), 22000);
    const onVis = () => {
      if (document.visibilityState === "visible") void loadWaiting();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [hubReportId, loadWaiting, sentRequestsOpen]);

  useEffect(() => {
    if (!navOverlayPartner) return;
    // 라우팅 실패/중단 시 오버레이가 고정되지 않도록 안전 타임아웃을 둔다.
    const t = window.setTimeout(() => {
      setNavOverlayPartner(null);
    }, 5000);
    return () => window.clearTimeout(t);
  }, [navOverlayPartner]);

  const selectedFriend = useMemo(() => {
    return relationshipItems.find((i) => hubItemKey(i) === selectedKey) ?? null;
  }, [relationshipItems, selectedKey]);

  const canAnalyze = Boolean(
    hubReportId &&
      selectedFriend?.relationship_report_id &&
      selectedFriend.row_kind !== "outbound_waiting",
  );

  const refreshAnalysisPreview = useCallback(async () => {
    if (!hubReportId) return;
    setAnalysisLoading(true);
    try {
      const preview = await fetchHubAnalysisFeed(
        hubReportId,
        relationshipItems,
        ANALYSIS_PREVIEW_LIMIT,
        ANALYSIS_MAX_TARGETS,
      );
      setAnalysisPreview(preview.items);
      setAnalysisHasMore(preview.hasMore);
    } finally {
      setAnalysisLoading(false);
    }
  }, [hubReportId, relationshipItems]);

  useEffect(() => {
    if (!hubReportId || relationshipItems.length === 0) {
      setAnalysisPreview([]);
      setAnalysisAll([]);
      setAnalysisAllLimit(ANALYSIS_PREVIEW_LIMIT);
      setAnalysisHasMore(false);
      return;
    }
    void refreshAnalysisPreview();
  }, [hubReportId, relationshipItems, refreshAnalysisPreview]);

  useEffect(() => {
    if (!allAnalysisOpen || !hubReportId || relationshipItems.length === 0) return;
    let cancelled = false;
    setAnalysisLoading(true);
    void (async () => {
      try {
        const all = await fetchHubAnalysisFeed(
          hubReportId,
          relationshipItems,
          analysisAllLimit,
          ANALYSIS_MAX_TARGETS,
        );
        if (!cancelled) {
          setAnalysisAll(all.items);
          setAnalysisHasMore(all.hasMore);
        }
      } finally {
        if (!cancelled) {
          setAnalysisLoading(false);
          setAnalysisLoadingMore(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [analysisAllLimit, allAnalysisOpen, hubReportId, relationshipItems]);

  const loadMoreAnalysis = useCallback(() => {
    if (analysisLoadingMore || analysisLoading || !analysisHasMore) return;
    setAnalysisLoadingMore(true);
    setAnalysisAllLimit((prev) => prev + ANALYSIS_PAGE_STEP);
  }, [
    analysisHasMore,
    analysisLoading,
    analysisLoadingMore,
  ]);

  async function toggleFavorite(item: RelationshipListItem, favorited: boolean) {
    if (!hubReportId || !item.relationship_report_id) return;
    const rrId = item.relationship_report_id;
    setFavoriteBusyId(rrId);
    setItems((prev) =>
      prev.map((r) =>
        r.relationship_report_id === rrId ? { ...r, is_favorite: favorited } : r,
      ),
    );
    try {
      const res = await fetch("/api/relationship/favorite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          relationship_report_id: rrId,
          viewer_report_id: hubReportId,
          favorited,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setItems((prev) =>
          prev.map((r) =>
            r.relationship_report_id === rrId
              ? { ...r, is_favorite: !favorited }
              : r,
          ),
        );
        alert(data?.error ?? messages.hub.favoriteSaveFailed);
      }
    } finally {
      setFavoriteBusyId(null);
    }
  }

  async function startNewInvite() {
    if (!hubReportId || inviteBusy) return;
    setInviteBusy(true);
    setFreshInviteToken(null);
    try {
      const res = await fetch("/api/invite/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId: hubReportId }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setReadiness({ status: "signed_out" });
          setGateOpen(true);
          return;
        }
        alert(data?.error ?? messages.hub.inviteCreateFailed);
        return;
      }
      const token = data?.invite?.invite_token as string | undefined;
      if (!token) {
        alert(messages.hub.inviteInfoUnavailable);
        return;
      }
      setFreshInviteToken(token);
      await load();
      void loadWaiting();
    } finally {
      setInviteBusy(false);
    }
  }

  async function deleteRequest(item: RelationshipListItem) {
    if (!hubReportId || !item.outbound_invite_id) return;
    if (!window.confirm(messages.hub.inviteCancelConfirm)) return;
    setDeleteBusyId(item.outbound_invite_id);
    try {
      const res = await fetch("/api/invite/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inviteId: item.outbound_invite_id,
          reportId: hubReportId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.error ?? messages.hub.inviteCancelFailed);
        return;
      }
      await load();
      void loadWaiting();
    } finally {
      setDeleteBusyId(null);
    }
  }

  async function resendRequest(item: RelationshipListItem) {
    const token = item.invite_token;
    if (token) {
      const ok = await copyInviteLink(buildInviteUrl(token, locale));
      setNoticeMessage(ok ? messages.hub.inviteLinkCopied : messages.hub.inviteLinkCopyFailed);
      return;
    }
    await startNewInvite();
  }

  async function submitManual(payload: {
    partnerName: string;
    birthDate: string;
    birthTime: string | null;
    birthTimeUnknown: boolean;
    birthPlace: string | null;
    birthPlaceUnknown: boolean;
    surveySkipped: boolean;
    surveyAnswers: Record<string, string> | null;
  }) {
    const reportIdForCreate = hubReportId.trim();
    if (!reportIdForCreate || readiness.status !== "ready") {
      setAddFriendOpen(false);
      setGateOpen(true);
      return;
    }
    if (manualBusy) return;
    setManualBusy(true);
    try {
      const res = await fetch("/api/relationship/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportIdA: reportIdForCreate, ...payload }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401) {
          setAddFriendOpen(false);
          setReadiness({ status: "signed_out" });
          setGateOpen(true);
          return;
        }
        alert(data?.error ?? messages.hub.relationshipCreateFailed);
        return;
      }
      setAddFriendOpen(false);
      if (typeof window !== "undefined") {
        localStorage.setItem("reportId", reportIdForCreate);
      }
      if (data?.own_birth_date_collision_warning) {
        alert(messages.hub.ownBirthDateCollisionWarning);
      }
      setConnectedFriendName(payload.partnerName);
      // The map fetches on its own (RelationshipMapSection) and only refetches
      // when refreshKey changes -- bump it, and focus the new friend so
      // "맵에서 보기" lands on them.
      if (typeof data?.relationship_report_id === "string") {
        setDiscoveryFocusOverride(data.relationship_report_id);
      }
      setMapRefreshKey((k) => k + 1);
      await load("full", reportIdForCreate);
    } catch {
      alert(messages.hub.relationshipCreateNetworkError);
    } finally {
      setManualBusy(false);
    }
  }

  // Relationship Discovery Flow V1: this viewer's own unseen connections
  // (DB is the source of truth -- no realtime/push, just a fetch on
  // mount, same as ConnectionRequestsPanel below). Works identically
  // whether the other person connected 5 minutes ago or 5 days ago.
  useEffect(() => {
    if (!hubReportId) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(
          `/api/connect/discoveries?reportId=${encodeURIComponent(hubReportId)}`,
        );
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        setDiscoveries(res.ok && Array.isArray(data?.discoveries) ? data.discoveries : []);
      } catch {
        if (!cancelled) setDiscoveries([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hubReportId]);

  function confirmDiscovery(item: DiscoveryItem) {
    if (discoveryBusyId) return;
    setDiscoveryBusyId(item.relationshipReportId);
    void fetch("/api/connect/discoveries/seen", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reportId: hubReportId,
        relationshipReportId: item.relationshipReportId,
      }),
    }).finally(() => {
      setDiscoveries((prev) =>
        prev.filter((d) => d.relationshipReportId !== item.relationshipReportId),
      );
      setDiscoveryBusyId(null);
      setDiscoveryFocusOverride(item.relationshipReportId);
      mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function openKindPicker(item: RelationshipListItem) {
    if (!item.relationship_report_id) {
      alert(messages.hub.pendingFriendCannotAnalyze);
      return;
    }
    setKindPickerTarget(item);
  }

  function navigateAnalyze(
    item: RelationshipListItem,
    surface: AnalysisSurface,
    family?: { perspective: FamilyPerspective; parentType: FamilyParentRole },
  ) {
    if (!item.relationship_report_id) {
      alert(messages.hub.pendingFriendCannotAnalyze);
      return;
    }
    const viewerId = hubReportId.trim();
    if (!viewerId || readiness.status !== "ready") {
      setKindPickerTarget(null);
      setGateOpen(true);
      return;
    }
    const partnerLabel = item.partner_name;
    setKindPickerTarget(null);
    setNavOverlayPartner(partnerLabel);
    router.push(
      localize(
        buildRelationshipAnalyzeUrl(
          item.relationship_report_id,
          viewerId,
          surface,
          family,
        ),
      ),
    );
  }

  function openAnalysisLog(log: HubAnalysisFeedItem) {
    if (!hubReportId) return;
    router.push(
      localize(
        `/relationship/${log.relationship_report_id}?viewer=${encodeURIComponent(hubReportId)}&kind=${encodeURIComponent(log.relationship_kind === "unspecified" ? "friendship" : log.relationship_kind)}`,
      ),
    );
  }

  function openSharedLog(log: HubAnalysisFeedItem) {
    if (!hubReportId) return;
    router.push(
      localize(
        `/relationship/${log.relationship_report_id}?viewer=${encodeURIComponent(hubReportId)}&kind=${encodeURIComponent(log.relationship_kind === "unspecified" ? "friendship" : log.relationship_kind)}&via=share&premiumSource=shared`,
      ),
    );
  }

  function handleRenameSave(name: string) {
    const item = renameTarget;
    if (!item?.relationship_report_id || !item.partner_report_id) return;
    if (item.row_kind !== "relationship_manual") return;
    void (async () => {
      const res = await fetch("/api/relationship/partner-name", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerReportId: item.partner_report_id,
          viewerReportId: hubReportId,
          name,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data?.error ?? messages.hub.renameSaveFailed);
        return;
      }
      await load("silent");
    })();
  }

  async function handleRemoveConfirm() {
    const item = removeTarget;
    if (
      !item?.relationship_report_id ||
      !hubReportId ||
      item.row_kind !== "relationship_manual" ||
      removeBusy
    ) {
      return;
    }
    setRemoveBusy(true);
    setRemoveError(null);
    try {
      const res = await fetch("/api/relationship/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          relationshipReportId: item.relationship_report_id,
          viewerReportId: hubReportId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setRemoveError(
          typeof data?.error === "string"
            ? data.error
            : messages.hub.removeFriendFailed,
        );
        return;
      }
      const removedKey = hubItemKey(item);
      setItems((prev) =>
        prev.filter((row) => hubItemKey(row) !== removedKey),
      );
      setSelectedKey((prev) => (prev === removedKey ? null : prev));
      setRemoveTarget(null);
      await loadWaiting();
    } catch {
      setRemoveError(messages.hub.removeFriendFailed);
    } finally {
      setRemoveBusy(false);
    }
  }

  function handleSelectFriend(item: RelationshipListItem) {
    const key = hubItemKey(item);
    setSelectedKey((prev) => (prev === key ? null : key));
  }

  return (
    <StitchSurveyShell className="stitch-survey stitch-results">
      <div className="mx-auto w-full max-w-lg px-5 py-6 sm:px-6 sm:py-8">
        <header className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
            RELATION HUB
          </p>
          <h1 className="stitch-headline mt-2 text-3xl text-primary">
            {messages.hub.title}
          </h1>
        </header>

        {hubReportId ? (
          <div ref={mapSectionRef} className="mb-8 space-y-4">
            <HubSectionHeading
              title={messages.relationshipMap.title}
              subtitle={messages.relationshipMap.subtitle}
            />
            <RelationshipMapSection
              viewerReportId={hubReportId}
              refreshKey={mapRefreshKey}
              focusRelationshipReportId={focusRelationshipReportId}
              onInvite={requestAddFriend}
              onExploreRelationship={(relationshipReportId, partnerName) =>
                setKindPickerTarget({
                  relationship_report_id: relationshipReportId,
                  partner_name: partnerName,
                  partner_report_id: null,
                  analysis_type: null,
                  status: "pending",
                  last_viewed: null,
                  invite_token: null,
                })
              }
              onFreeAnalysis={(relationshipReportId) =>
                router.push(
                  localize(
                    relationshipDetailRoute({
                      relationshipReportId,
                      viewerReportId: hubReportId,
                    }),
                  ),
                )
              }
            />
            {discoveries[0] ? (
              <RelationshipDiscoveryCard
                viewerReportId={hubReportId}
                discovery={discoveries[0]}
                busy={discoveryBusyId === discoveries[0].relationshipReportId}
                onConfirm={() => confirmDiscovery(discoveries[0])}
              />
            ) : null}
          </div>
        ) : null}

        <RelationHubBanner
          visible={bannerVisible && reportIdReady && !hubIsEmpty}
          onDismiss={() => {
            dismissBanner();
            setBannerVisible(false);
          }}
        />

        {!reportIdReady || recovering ? (
          <div className="space-y-8">
            {recovering ? (
              <p className="text-center text-xs text-on-surface-variant">
                {messages.hub.loadingRecords}
              </p>
            ) : null}
            <FriendStoryRowSkeleton />
            <RelationHubActionSkeleton />
            <HubAnalysisListSkeleton />
          </div>
        ) : err ? (
          <p className="rounded-2xl border border-outline-variant/30 bg-surface-container-low/50 py-8 text-center text-sm text-on-surface-variant">
            {err}
          </p>
        ) : (
          <FadeInContent>
            <div className="space-y-8">
              {isSignedIn && !lookupFailed && (!reportIdReady || recovering || readiness.status === "loading") ? (
                <section
                  role="status"
                  aria-live="polite"
                  className="stitch-hero-panel flex items-center gap-3 rounded-extra-large p-5 text-left"
                >
                  <span
                    aria-hidden
                    className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-secondary/30 border-t-secondary"
                  />
                  <p className="text-sm text-on-surface-variant">{messages.hub.profileCheckingBody}</p>
                </section>
              ) : lookupFailed ? (
                <section role="alert" className="stitch-hero-panel rounded-extra-large p-6 text-left">
                  <h2 className="stitch-headline text-xl leading-snug text-primary">
                    {messages.hub.profileLookupFailedTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {messages.hub.profileLookupFailedBody}
                  </p>
                  <button
                    type="button"
                    className="stitch-cta-primary mt-5 w-full"
                    onClick={retryReportLookup}
                  >
                    {messages.hub.profileLookupFailedRetry}
                  </button>
                </section>
              ) : readiness.status !== "ready" && readiness.status !== "loading" ? (
                <section className="stitch-hero-panel rounded-extra-large p-6">
                  <FriendAddGateContent
                    readiness={readiness}
                    surveyRequired={surveyRequired}
                    onSignIn={gateSignIn}
                    onBuyRelationship={gateBuyRelationship}
                    onFillProfile={gateFillProfile}
                  />
                </section>
              ) : null}

              {!hubReportId ? null : loading && items.length === 0 ? (
                <>
                  <FriendStoryRowSkeleton />
                  <RelationHubActionSkeleton />
                  <HubAnalysisListSkeleton />
                </>
              ) : hubIsEmpty ? (
                <RelationHubActionButtons
                  emptyHub
                  canAnalyze={false}
                  onAnalyze={() => {}}
                  onAddFriend={requestAddFriend}
                />
              ) : (
                <>
                  <div className="space-y-4">
                    <HubSectionHeading
                      title={messages.hub.friendListTitle}
                      subtitle={messages.hub.friendListSubtitle}
                    />
                    {hubReportId ? (
                      <ConnectionRequestsPanel
                        reportId={hubReportId}
                        onResponded={() => setMapRefreshKey((k) => k + 1)}
                        onAccepted={(name) => setConnectedFriendName(name)}
                      />
                    ) : null}
                    <FriendStoryRow
                      friends={relationshipItems}
                      loading={false}
                      isSignedIn={isSignedIn ?? false}
                      selectedId={selectedKey}
                      favoritesOnly={favoritesOnly}
                      onToggleFavoritesOnly={() => setFavoritesOnly((v) => !v)}
                      onSelect={handleSelectFriend}
                      onAddFriend={requestAddFriend}
                      onShowAll={() => setFriendsListOpen(true)}
                      onRename={(item) => setRenameTarget(item)}
                      onRemove={(item) => {
                        if (item.row_kind !== "relationship_manual") return;
                        setRemoveError(null);
                        setRemoveTarget(item);
                      }}
                      onToggleFavorite={(item) =>
                        void toggleFavorite(item, !item.is_favorite)
                      }
                    />

                    <RelationHubActionButtons
                      canAnalyze={canAnalyze}
                      analyzeLabel={
                        selectedFriend
                          ? messages.hub.analyzeWithName(selectedFriend.partner_name)
                          : messages.hub.analyzeCta
                      }
                      onAnalyze={() => {
                        if (selectedFriend) openKindPicker(selectedFriend);
                        else alert(messages.hub.selectFriendFirst);
                      }}
                      onAddFriend={requestAddFriend}
                    />
                  </div>

                  {sharedWithMe.length > 0 ? (
                    <div className="space-y-4">
                      <HubSectionHeading
                        title={messages.hub.sharedWithMeTitle}
                        subtitle={messages.hub.sharedWithMeSubtitle}
                      />
                      <HubAnalysisSection
                        items={sharedWithMe}
                        loading={false}
                        totalCount={sharedWithMe.length}
                        onOpenLog={openSharedLog}
                        onShowMore={() => {}}
                      />
                    </div>
                  ) : null}

                  <div className="space-y-4">
                    <HubSectionHeading
                      title={messages.hub.recentAnalysisTitle}
                      subtitle={messages.hub.recentAnalysisSubtitle}
                    />
                    <HubAnalysisSection
                      items={analysisPreview}
                      loading={analysisLoading}
                      totalCount={analysisPreview.length}
                      onOpenLog={openAnalysisLog}
                      onShowMore={() => setAllAnalysisOpen(true)}
                    />
                  </div>
                </>
              )}
            </div>
          </FadeInContent>
        )}
      </div>

      <RenameFriendDialog
        open={renameTarget != null}
        initialName={renameTarget?.partner_name ?? ""}
        onClose={() => setRenameTarget(null)}
        onSave={handleRenameSave}
      />

      <RemoveFriendDialog
        open={removeTarget != null}
        partnerName={removeTarget?.partner_name ?? ""}
        busy={removeBusy}
        error={removeError}
        onClose={() => {
          if (removeBusy) return;
          setRemoveTarget(null);
          setRemoveError(null);
        }}
        onConfirm={() => void handleRemoveConfirm()}
      />

      <ConnectionSuccessModal
        open={connectedFriendName != null}
        title={messages.connect.connectedSharerTitle(connectedFriendName ?? "")}
        body={messages.connect.connectedSharerBody}
        primaryLabel={messages.connect.connectedSharerPrimaryCta}
        onPrimary={() => {
          setConnectedFriendName(null);
          setAddFriendOpen(false);
          mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        secondaryLabel={messages.connect.connectedSharerSecondaryCta}
        onSecondary={() => setConnectedFriendName(null)}
      />

      <StitchKindPickerSheet
        open={kindPickerTarget != null}
        partnerName={
          kindPickerTarget
            ? kindPickerTarget.partner_name
            : ""
        }
        onClose={() => setKindPickerTarget(null)}
        onSelect={(surface, family) => {
          if (kindPickerTarget) navigateAnalyze(kindPickerTarget, surface, family);
        }}
      />

      <AnimatePresence>
        {navOverlayPartner ? (
          <RelationAnalyzeNavOverlay partnerName={navOverlayPartner} />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {addFriendOpen ? (
          <AddFriendSheet
            open={addFriendOpen}
            tab={addFriendTab}
            onTabChange={setAddFriendTab}
            onClose={() => setAddFriendOpen(false)}
            onShowSentRequests={() => {
              setSentRequestsOpen(true);
              void loadWaiting();
            }}
            manualBusy={manualBusy}
            myReportId={hubReportId}
            onManualSubmit={submitManual}
          />
        ) : null}
      </AnimatePresence>

      <SentRequestsSheet
        open={sentRequestsOpen}
        items={waitingItems}
        busyId={deleteBusyId}
        onClose={() => setSentRequestsOpen(false)}
        onResend={(item) => void resendRequest(item)}
        onCancel={(item) => void deleteRequest(item)}
      />

      <FriendsListSheet
        open={friendsListOpen}
        friends={relationshipItems}
        selectedId={selectedKey}
        onClose={() => setFriendsListOpen(false)}
        onSelect={handleSelectFriend}
      />

      <AllAnalysisSheet
        open={allAnalysisOpen}
        items={analysisAll}
        loading={analysisLoading}
        hasMore={analysisHasMore}
        loadingMore={analysisLoadingMore}
        onLoadMore={() => void loadMoreAnalysis()}
        onClose={() => setAllAnalysisOpen(false)}
        onOpenLog={openAnalysisLog}
      />

      <FriendAddGateDialog
        open={gateOpen && readiness.status !== "ready" && readiness.status !== "loading"}
        onClose={() => setGateOpen(false)}
        readiness={readiness}
        surveyRequired={surveyRequired}
        onSignIn={gateSignIn}
        onBuyRelationship={gateBuyRelationship}
        onFillProfile={gateFillProfile}
      />

      <NoticeDialog
        open={Boolean(noticeMessage)}
        message={noticeMessage}
        onClose={() => setNoticeMessage(null)}
      />
    </StitchSurveyShell>
  );
}
