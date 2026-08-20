export type Platform = "tiktok" | "instagram";

export type AccountLookup =
  | {
      status: "found";
      platform: Platform;
      handle: string;
      displayName: string | null;
      bio: string | null;
      avatarUrl: string | null;
      verified: boolean | null;
      /** Public counters. Only present when the platform actually returned them. */
      followers: number | null;
      following: number | null;
      posts: number | null;
      totalLikes: number | null;
      profileUrl: string;
      /** Which fields came back from the source, for honest data-confidence UI. */
      fields: string[];
    }
  | { status: "not_found"; platform: Platform; handle: string }
  | { status: "unavailable"; platform: Platform; handle: string; reason: string };

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

function num(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function collectFields(o: Record<string, unknown>): string[] {
  return Object.entries(o)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k]) => k);
}

async function lookupTikTok(handle: string): Promise<AccountLookup> {
  const profileUrl = `https://www.tiktok.com/@${handle}`;
  let html: string;
  try {
    const res = await fetch(profileUrl, {
      headers: { "user-agent": UA, "accept-language": "fr-FR,fr;q=0.9,en;q=0.8" },
    });
    if (res.status === 404) return { status: "not_found", platform: "tiktok", handle };
    if (!res.ok) {
      return {
        status: "unavailable",
        platform: "tiktok",
        handle,
        reason: `TikTok a répondu ${res.status} à notre requête publique.`,
      };
    }
    html = await res.text();
  } catch (e) {
    return {
      status: "unavailable",
      platform: "tiktok",
      handle,
      reason: `La source publique TikTok est injoignable (${(e as Error).message}).`,
    };
  }

  const match = html.match(
    /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/,
  );
  if (!match?.[1]) {
    return {
      status: "unavailable",
      platform: "tiktok",
      handle,
      reason: "TikTok n'a pas renvoyé les données publiques du profil pour cette requête.",
    };
  }

  try {
    const data = JSON.parse(match[1]) as Record<string, any>;
    const detail = data?.["__DEFAULT_SCOPE__"]?.["webapp.user-detail"];
    const user = detail?.userInfo?.user;
    const stats = detail?.userInfo?.stats;
    const stats2 = detail?.userInfo?.statsV2;
    // statsV2 carries string counters that avoid 32-bit overflow on big accounts.
    const pick = (a: unknown, b: unknown) => {
      const fromV2 = typeof b === "string" ? Number(b) : num(b);
      if (fromV2 !== null && Number.isFinite(fromV2) && fromV2 >= 0) return fromV2;
      const fromV1 = num(a);
      return fromV1 !== null && fromV1 >= 0 ? fromV1 : null;
    };
    if (!user?.uniqueId) return { status: "not_found", platform: "tiktok", handle };

    const base = {
      displayName: (user.nickname as string) || null,
      bio: (user.signature as string) || null,
      avatarUrl: (user.avatarLarger as string) || (user.avatarMedium as string) || null,
      verified: typeof user.verified === "boolean" ? user.verified : null,
      followers: pick(stats?.followerCount, stats2?.followerCount),
      following: pick(stats?.followingCount, stats2?.followingCount),
      posts: pick(stats?.videoCount, stats2?.videoCount),
      totalLikes: pick(stats?.heartCount, stats2?.heartCount),
    };
    return {
      status: "found",
      platform: "tiktok",
      handle: user.uniqueId as string,
      profileUrl,
      ...base,
      fields: collectFields(base as unknown as Record<string, unknown>),
    };
  } catch {
    return {
      status: "unavailable",
      platform: "tiktok",
      handle,
      reason: "Le format des données publiques TikTok n'a pas pu être lu.",
    };
  }
}

async function lookupInstagram(handle: string): Promise<AccountLookup> {
  const profileUrl = `https://www.instagram.com/${handle}/`;
  try {
    const res = await fetch(
      `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(handle)}`,
      {
        headers: {
          "user-agent": UA,
          "x-ig-app-id": "936619743392459",
          accept: "application/json",
        },
      },
    );
    if (res.status === 404) return { status: "not_found", platform: "instagram", handle };
    if (!res.ok) {
      return {
        status: "unavailable",
        platform: "instagram",
        handle,
        reason: `Instagram a répondu ${res.status}. Les profils publics ne sont pas toujours lisibles sans autorisation officielle.`,
      };
    }
    const json = (await res.json()) as Record<string, any>;
    const user = json?.["data"]?.user;
    if (!user?.username) return { status: "not_found", platform: "instagram", handle };
    const base = {
      displayName: (user.full_name as string) || null,
      bio: (user.biography as string) || null,
      avatarUrl: (user.profile_pic_url_hd as string) || (user.profile_pic_url as string) || null,
      verified: typeof user.is_verified === "boolean" ? user.is_verified : null,
      followers: num(user?.edge_followed_by?.count),
      following: num(user?.edge_follow?.count),
      posts: num(user?.edge_owner_to_timeline_media?.count),
      totalLikes: null as number | null,
    };
    return {
      status: "found",
      platform: "instagram",
      handle: user.username as string,
      profileUrl,
      ...base,
      fields: collectFields(base as unknown as Record<string, unknown>),
    };
  } catch (e) {
    return {
      status: "unavailable",
      platform: "instagram",
      handle,
      reason: `La source publique Instagram est injoignable (${(e as Error).message}).`,
    };
  }
}

export async function lookupAccount(platform: Platform, handle: string): Promise<AccountLookup> {
  const clean = handle.trim().replace(/^@+/, "").replace(/\/+$/, "");
  if (!/^[A-Za-z0-9._]{1,30}$/.test(clean)) {
    return { status: "not_found", platform, handle: clean };
  }
  return platform === "tiktok" ? lookupTikTok(clean) : lookupInstagram(clean);
}