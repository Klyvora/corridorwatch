/**
 * CorridorWatch API Routes
 *
 * GET /api/v1/anchors              List all known anchors (seed data)
 * GET /api/v1/anchors/:domain/toml Fetch and parse TOML for a domain
 * GET /api/v1/anchors/:domain/info Fetch SEP-6 /info for a domain
 * GET /api/v1/health               Ping all anchors, return status
 * GET /api/v1/corridor             Compare anchors for send/receive pair
 * GET /api/v1/regions              List all regions
 * GET /api/v1/assets               List all assets
 */

import { FastifyPluginAsync } from "fastify";
import { ANCHOR_SEEDS, ALL_REGIONS, ALL_ASSETS } from "../anchors.js";
import { fetchToml, fetchSep6Info, pingEndpoint } from "../toml.js";

// Simple in-process cache: key -> { data, expiresAt }
const cache = new Map<string, { data: unknown; expiresAt: number }>();
const TTL = parseInt(process.env.CACHE_TTL_SECONDS ?? "60", 10) * 1000;

function cached<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() < hit.expiresAt) return Promise.resolve(hit.data as T);
  return fn().then((data) => {
    cache.set(key, { data, expiresAt: Date.now() + TTL });
    return data;
  });
}

export const apiRoutes: FastifyPluginAsync = async (fastify) => {

  // List all anchors
  fastify.get("/anchors", async () => {
    return { anchors: ANCHOR_SEEDS };
  });

  // Fetch TOML for a domain (cached, proxied to avoid CORS)
  fastify.get<{ Params: { domain: string } }>(
    "/anchors/:domain/toml",
    async (request, reply) => {
      const { domain } = request.params;
      if (!/^[a-zA-Z0-9.-]+$/.test(domain)) {
        return reply.status(400).send({ error: "Invalid domain" });
      }
      const result = await cached(`toml:${domain}`, () => fetchToml(domain));
      return result;
    }
  );

  // Fetch SEP-6 info for a domain
  fastify.get<{ Params: { domain: string } }>(
    "/anchors/:domain/info",
    async (request, reply) => {
      const { domain } = request.params;
      if (!/^[a-zA-Z0-9.-]+$/.test(domain)) {
        return reply.status(400).send({ error: "Invalid domain" });
      }

      const tomlResult = await cached(`toml:${domain}`, () => fetchToml(domain));
      const transferServer = tomlResult.toml.TRANSFER_SERVER;

      if (!transferServer) {
        return reply.status(404).send({ error: "No transfer server found in TOML" });
      }

      const info = await cached(`info:${domain}`, () =>
        fetchSep6Info(transferServer)
      );

      return { domain, transferServer, info };
    }
  );

  // Health check — ping all known anchors
  fastify.get("/health", async () => {
    const results = await Promise.allSettled(
      ANCHOR_SEEDS.map(async (anchor) => {
        const tomlUrl = `https://${anchor.homeDomain}/.well-known/stellar.toml`;
        const responseMs = await pingEndpoint(tomlUrl);
        return {
          name: anchor.name,
          homeDomain: anchor.homeDomain,
          status: responseMs !== null ? "up" : "down",
          responseMs,
          checkedAt: new Date().toISOString(),
        };
      })
    );

    return {
      checkedAt: new Date().toISOString(),
      anchors: results.map((r) =>
        r.status === "fulfilled"
          ? r.value
          : { status: "error", error: String(r.reason) }
      ),
    };
  });

  // Corridor comparison
  fastify.get<{
    Querystring: { send?: string; receive?: string; asset?: string };
  }>("/corridor", async (request) => {
    const { send, receive, asset = "USDC" } = request.query;

    // Filter anchors that serve both regions
    const matching = ANCHOR_SEEDS.filter((a) => {
      const serveSend = !send || a.regions.includes(send) || a.regions.includes("Global");
      const serveReceive = !receive || a.regions.includes(receive) || a.regions.includes("Global");
      const hasAsset = !asset || a.assets.includes(asset);
      return serveSend && serveReceive && hasAsset;
    });

    // Fetch TOML and info for each matching anchor in parallel
    const details = await Promise.allSettled(
      matching.map(async (anchor) => {
        const tomlResult = await cached(`toml:${anchor.homeDomain}`, () =>
          fetchToml(anchor.homeDomain)
        );

        let sep6Info = null;
        if (tomlResult.toml.TRANSFER_SERVER) {
          sep6Info = await cached(`info:${anchor.homeDomain}`, () =>
            fetchSep6Info(tomlResult.toml.TRANSFER_SERVER!)
          );
        }

        return {
          name: anchor.name,
          homeDomain: anchor.homeDomain,
          type: anchor.type,
          regions: anchor.regions,
          assets: anchor.assets,
          transferServer: tomlResult.toml.TRANSFER_SERVER ?? null,
          transferServerSep24: tomlResult.toml.TRANSFER_SERVER_SEP0024 ?? null,
          webAuthEndpoint: tomlResult.toml.WEB_AUTH_ENDPOINT ?? null,
          orgName: tomlResult.toml.DOCUMENTATION?.ORG_NAME ?? anchor.name,
          orgUrl: tomlResult.toml.DOCUMENTATION?.ORG_URL ?? null,
          orgLogo: tomlResult.toml.DOCUMENTATION?.ORG_LOGO ?? null,
          currencies: tomlResult.toml.CURRENCIES ?? [],
          sep6Info,
          tomlError: tomlResult.error ?? null,
          fetchedAt: tomlResult.fetchedAt,
        };
      })
    );

    return {
      sendRegion: send ?? "Global",
      receiveRegion: receive ?? "Global",
      asset,
      results: details.map((r) =>
        r.status === "fulfilled" ? r.value : { error: String(r.reason) }
      ),
    };
  });

  // Static lists
  fastify.get("/regions", async () => ({ regions: ALL_REGIONS }));
  fastify.get("/assets", async () => ({ assets: ALL_ASSETS }));
};