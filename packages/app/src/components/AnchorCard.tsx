"use client";

import clsx from "clsx";
import type { CorridorResult } from "@/lib/api";

interface Props {
  anchor: CorridorResult;
  rank: number;
}

function truncate(s: string, n = 40) {
  return s.length > n ? s.slice(0, n) + "..." : s;
}

function sepBadge(label: string, available: boolean) {
  return (
    <span
      key={label}
      className={clsx(
        "badge",
        available
          ? "bg-green-950/60 text-cw-green border border-green-900/30"
          : "bg-gray-900/60 text-cw-muted border border-cw-border"
      )}
    >
      {label}
    </span>
  );
}

export function AnchorCard({ anchor, rank }: Props) {
  const hasSep6 = !!anchor.transferServer;
  const hasSep24 = !!anchor.transferServerSep24;
  const hasAuth = !!anchor.webAuthEndpoint;
  const isHealthy = !anchor.tomlError;

  const typeColors: Record<string, string> = {
    remittance: "bg-blue-950/50 text-cw-sky border-blue-900/30",
    exchange: "bg-purple-950/50 text-purple-400 border-purple-900/30",
    bank: "bg-amber-950/50 text-cw-amber border-amber-900/30",
    wallet: "bg-teal-950/50 text-teal-400 border-teal-900/30",
  };

  return (
    <div className="card hover:border-cw-blue transition-colors duration-200">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-cw-muted w-7 text-right">
            {rank}
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-white text-base">
                {anchor.orgName || anchor.name}
              </h3>
              <span
                className={clsx(
                  "badge border",
                  typeColors[anchor.type] ?? "bg-gray-900 text-cw-muted border-cw-border"
                )}
              >
                {anchor.type}
              </span>
              <span
                className={clsx(
                  "badge border",
                  isHealthy
                    ? "bg-green-950/40 text-cw-green border-green-900/30"
                    : "bg-red-950/40 text-cw-red border-red-900/30"
                )}
              >
                {isHealthy ? "TOML OK" : "TOML Error"}
              </span>
            </div>
            <p className="text-xs text-cw-muted mt-0.5 font-mono">
              {anchor.homeDomain}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {sepBadge("SEP-6", hasSep6)}
          {sepBadge("SEP-24", hasSep24)}
          {sepBadge("SEP-10", hasAuth)}
        </div>
      </div>

      {/* Assets */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {anchor.assets.map((a) => (
          <span
            key={a}
            className="badge bg-cw-bg border border-cw-border text-cw-muted"
          >
            {a}
          </span>
        ))}
      </div>

      {/* Regions */}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {anchor.regions.map((r) => (
          <span
            key={r}
            className="badge bg-cw-sky/10 text-cw-sky border border-cw-sky/20"
          >
            {r}
          </span>
        ))}
      </div>

      {/* Transfer server info */}
      {anchor.transferServer && (
        <div className="mt-4 pt-4 border-t border-cw-border">
          <p className="text-xs text-cw-muted mb-1">Transfer Server</p>
          <p className="font-mono text-xs text-white/70 break-all">
            {truncate(anchor.transferServer)}
          </p>
        </div>
      )}

      {/* TOML error */}
      {anchor.tomlError && (
        <div className="mt-3 text-xs text-cw-red bg-red-950/20 border border-red-900/20 rounded px-3 py-2">
          {anchor.tomlError}
        </div>
      )}

      {/* Links */}
      <div className="mt-4 flex gap-3">
        {anchor.orgUrl && (
          <a
            href={anchor.orgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-cw-blue hover:underline"
          >
            Website
          </a>
        )}
        <a
          href={`https://${anchor.homeDomain}/.well-known/stellar.toml`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-cw-muted hover:text-white transition-colors"
        >
          stellar.toml
        </a>
        <a
          href={`https://stellar.expert/explorer/public/account/${anchor.homeDomain}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-cw-muted hover:text-white transition-colors"
        >
          Explorer
        </a>
      </div>
    </div>
  );
}