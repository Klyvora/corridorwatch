"use client";

import { useState } from "react";
import { CorridorFilter } from "@/components/CorridorFilter";
import { AnchorCard } from "@/components/AnchorCard";
import { HealthMonitor } from "@/components/HealthMonitor";
import { useCorridorData } from "@/lib/useData";

type Tab = "corridor" | "health";

export default function Page() {
  const [tab, setTab] = useState<Tab>("corridor");

  const {
    sendRegion, setSendRegion,
    receiveRegion, setReceiveRegion,
    asset, setAsset,
    results, loading, error, lastUpdated,
    refresh,
  } = useCorridorData();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-cw-border bg-cw-card/60 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cw-blue to-cw-sky flex items-center justify-center text-xs font-bold">
              C
            </div>
            <span className="font-semibold text-base tracking-tight">
              Corridor<span className="text-cw-sky">Watch</span>
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cw-blue/10 text-cw-sky border border-cw-blue/20">
              Stellar
            </span>
          </div>

          <nav className="flex gap-1">
            {(["corridor", "health"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`text-sm px-4 py-1.5 rounded-lg transition-colors ${
                  tab === t
                    ? "bg-cw-blue text-white"
                    : "text-cw-muted hover:text-white"
                }`}
              >
                {t === "corridor" ? "Corridor Compare" : "Anchor Health"}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10 space-y-8">
        {tab === "corridor" && (
          <>
            {/* Hero */}
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Find the best Stellar corridor
              </h1>
              <p className="text-cw-muted text-sm">
                Compare fees, supported assets, and SEP compliance across all active Stellar anchors in real time.
              </p>
            </div>

            {/* Filter */}
            <CorridorFilter
              sendRegion={sendRegion}
              receiveRegion={receiveRegion}
              asset={asset}
              loading={loading}
              onSendChange={setSendRegion}
              onReceiveChange={setReceiveRegion}
              onAssetChange={setAsset}
              onRefresh={refresh}
            />

            {/* Stats row */}
            {results.length > 0 && (
              <div className="flex items-center justify-between text-sm">
                <p className="text-cw-muted">
                  <span className="text-white font-semibold">{results.length}</span>{" "}
                  anchors support {sendRegion} → {receiveRegion} in {asset}
                </p>
                {lastUpdated && (
                  <p className="text-xs text-cw-muted">Updated {lastUpdated}</p>
                )}
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="card border-cw-red/30 bg-red-950/10 text-cw-red text-sm">
                {error} — Is the API running on port 3001?
              </div>
            )}

            {/* Loading */}
            {loading && results.length === 0 && (
              <div className="text-center py-16 text-cw-muted text-sm">
                Fetching anchor data...
              </div>
            )}

            {/* No results */}
            {!loading && results.length === 0 && !error && (
              <div className="text-center py-16 text-cw-muted text-sm">
                No anchors found for this corridor. Try a different combination.
              </div>
            )}

            {/* Results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {results.map((anchor, i) => (
                <AnchorCard key={anchor.homeDomain} anchor={anchor} rank={i + 1} />
              ))}
            </div>
          </>
        )}

        {tab === "health" && (
          <>
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Anchor Health Monitor
              </h1>
              <p className="text-cw-muted text-sm">
                Live status of every known Stellar anchor&apos;s TOML endpoint.
              </p>
            </div>
            <HealthMonitor />
          </>
        )}
      </main>

      <footer className="border-t border-cw-border py-5 text-center">
        <p className="text-xs text-cw-muted">
          CorridorWatch — open source on{" "}
          <a
            href="https://github.com/Klyvora/corridorwatch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cw-blue hover:underline"
          >
            GitHub
          </a>{" "}
          · Data sourced from public Stellar anchor TOML files
        </p>
      </footer>
    </div>
  );
}