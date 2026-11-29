import { createHash } from "node:crypto";
import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { createServerSupabaseClient } from "@/lib/supabase/serverClient";
import { logServerError } from "@/lib/security/safeLog";

export type LiteCacheKind = "essence_self_lite" | "current_self_lite";

const CACHE_TABLE = "lite_report_cache";

/**
 * Generates a Lite report as JSON. With `cacheKind`, the result is cached
 * server-side (public.lite_report_cache) under a hash of the exact request,
 * so the same input never pays for a second 10-20 s LLM call -- before, the
 * only cache was the browser's localStorage, which a new device or a fresh
 * sign-in does not have.
 *
 * Any cache failure (table not migrated yet, network, bad row) falls through
 * to the normal LLM call; caching never changes what is returned.
 */
export async function runLiteLlmJson<T>(
  messages: ChatCompletionMessageParam[],
  options?: { cacheKind?: LiteCacheKind },
): Promise<T> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY가 설정되지 않았습니다.");
  }

  const request = {
    model: process.env.OPENAI_LITE_MODEL?.trim() || "gpt-4o-mini",
    messages,
    temperature: 0.65,
    max_tokens: 2200,
    response_format: { type: "json_object" as const },
  };

  const cacheKind = options?.cacheKind;
  const cacheKey = cacheKind
    ? createHash("sha256").update(JSON.stringify(request)).digest("hex")
    : null;

  if (cacheKind && cacheKey) {
    const cached = await readCache<T>(cacheKey);
    if (cached) return cached;
  }

  const openai = new OpenAI({ apiKey });
  const completion = await openai.chat.completions.create(request);

  const raw = completion.choices[0]?.message?.content?.trim();
  if (!raw) throw new Error("LLM 응답이 비어 있습니다.");
  const parsed = JSON.parse(raw) as T;

  if (cacheKind && cacheKey) {
    await writeCache(cacheKey, cacheKind, parsed);
  }
  return parsed;
}

async function readCache<T>(cacheKey: string): Promise<T | null> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from(CACHE_TABLE)
      .select("report")
      .eq("cache_key", cacheKey)
      .maybeSingle();
    if (error || !data?.report || typeof data.report !== "object") return null;
    // Callers mutate the report (report_type, language, tone polish): hand
    // them their own copy.
    return structuredClone(data.report) as T;
  } catch {
    return null;
  }
}

async function writeCache(cacheKey: string, kind: LiteCacheKind, report: unknown): Promise<void> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return;
  try {
    const { error } = await supabase
      .from(CACHE_TABLE)
      .upsert({ cache_key: cacheKey, kind, report }, { onConflict: "cache_key", ignoreDuplicates: true });
    // 42P01 = table not migrated yet: expected until the migration is applied.
    if (error && error.code !== "42P01" && error.code !== "PGRST205") {
      logServerError("liteReportCache.write", error, "db_insert_failed");
    }
  } catch {
    // Cache is best-effort.
  }
}
