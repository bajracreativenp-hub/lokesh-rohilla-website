import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type RootSearchParams = Record<string, string | string[] | undefined>;

/**
 * Root route fallback: primary 307 redirect is handled in next.config.ts and
 * src/proxy.ts; this guarantees `/` never renders stale content and always
 * preserves query parameters (UTM, fbclid, etc.) when redirecting to /businessdoctor.
 */
export default async function RootRedirectPage({
  searchParams,
}: {
  searchParams: Promise<RootSearchParams>;
}) {
  const resolved = await searchParams;
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(resolved)) {
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else if (typeof value === "string") {
      params.append(key, value);
    }
  }

  const qs = params.toString();
  redirect(qs ? `/businessdoctor?${qs}` : "/businessdoctor");
}
