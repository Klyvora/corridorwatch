/**
 * Anchor TOML Fetcher
 *
 * Every Stellar anchor publishes a stellar.toml at:
 *   https://{home_domain}/.well-known/stellar.toml
 *
 * This module fetches and parses those files, extracting
 * the transfer server URLs, supported currencies, and
 * SEP compliance flags.
 */

import fetch from "node-fetch";
import TOML from "toml";

const TIMEOUT_MS = parseInt(process.env.REQUEST_TIMEOUT_MS ?? "8000", 10);

export interface AnchorCurrency {
  code: string;
  issuer?: string;
  status?: string;
  is_asset_anchored?: boolean;
  anchor_asset_type?: string;
  anchor_asset?: string;
  redemption_instructions?: string;
  collateral_addresses?: string[];
}

export interface StellarToml {
  NETWORK_PASSPHRASE?: string;
  TRANSFER_SERVER?: string;
  TRANSFER_SERVER_SEP0024?: string;
  WEB_AUTH_ENDPOINT?: string;
  SIGNING_KEY?: string;
  DOCUMENTATION?: {
    ORG_NAME?: string;
    ORG_URL?: string;
    ORG_LOGO?: string;
    ORG_DESCRIPTION?: string;
    ORG_TWITTER?: string;
  };
  CURRENCIES?: AnchorCurrency[];
  ACCOUNTS?: string[];
}

export interface AnchorInfo {
  homeDomain: string;
  toml: StellarToml;
  fetchedAt: number;
  error?: string;
}

/**
 * Fetch and parse a stellar.toml for a given home domain.
 */
export async function fetchToml(homeDomain: string): Promise<AnchorInfo> {
  const url = `https://${homeDomain}/.well-known/stellar.toml`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      signal: controller.signal as Parameters<typeof fetch>[1] extends { signal?: infer S } ? S : never,
      headers: { "User-Agent": "CorridorWatch/0.1" },
    });

    if (!res.ok) {
      return {
        homeDomain,
        toml: {},
        fetchedAt: Date.now(),
        error: `HTTP ${res.status}`,
      };
    }

    const text = await res.text();
    const parsed = TOML.parse(text) as StellarToml;
    return { homeDomain, toml: parsed, fetchedAt: Date.now() };
  } catch (err) {
    return {
      homeDomain,
      toml: {},
      fetchedAt: Date.now(),
      error: err instanceof Error ? err.message : "Unknown error",
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetch the SEP-6 /info endpoint for an anchor.
 * Returns raw JSON or null on failure.
 */
export async function fetchSep6Info(
  transferServer: string
): Promise<Record<string, unknown> | null> {
  const url = `${transferServer}/info`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      signal: controller.signal as Parameters<typeof fetch>[1] extends { signal?: infer S } ? S : never,
      headers: { "User-Agent": "CorridorWatch/0.1" },
    });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Ping an endpoint and return response time in ms.
 * Returns null if unreachable.
 */
export async function pingEndpoint(url: string): Promise<number | null> {
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: controller.signal as Parameters<typeof fetch>[1] extends { signal?: infer S } ? S : never,
      headers: { "User-Agent": "CorridorWatch/0.1" },
    });
    return res.ok ? Date.now() - start : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}