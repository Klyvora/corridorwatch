const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export interface AnchorSeed {
  name: string;
  homeDomain: string;
  regions: string[];
  assets: string[];
  type: string;
}

export interface HealthResult {
  name: string;
  homeDomain: string;
  status: "up" | "down" | "error";
  responseMs: number | null;
  checkedAt: string;
}

export interface CorridorResult {
  name: string;
  homeDomain: string;
  type: string;
  regions: string[];
  assets: string[];
  transferServer: string | null;
  transferServerSep24: string | null;
  webAuthEndpoint: string | null;
  orgName: string;
  orgUrl: string | null;
  orgLogo: string | null;
  currencies: unknown[];
  sep6Info: Record<string, unknown> | null;
  tomlError: string | null;
  fetchedAt: number;
  error?: string;
}

export const api = {
  listAnchors: () => get<{ anchors: AnchorSeed[] }>("/anchors"),

  getToml: (domain: string) =>
    get<{ homeDomain: string; toml: Record<string, unknown>; error?: string }>(
      `/anchors/${domain}/toml`
    ),

  getInfo: (domain: string) =>
    get<{ domain: string; transferServer: string; info: unknown }>(
      `/anchors/${domain}/info`
    ),

  getHealth: () =>
    get<{ checkedAt: string; anchors: HealthResult[] }>("/health"),

  getCorridor: (params: { send?: string; receive?: string; asset?: string }) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => !!v) as [string, string][]
    ).toString();
    return get<{
      sendRegion: string;
      receiveRegion: string;
      asset: string;
      results: CorridorResult[];
    }>(`/corridor${qs ? `?${qs}` : ""}`);
  },

  getRegions: () => get<{ regions: string[] }>("/regions"),
  getAssets: () => get<{ assets: string[] }>("/assets"),
};