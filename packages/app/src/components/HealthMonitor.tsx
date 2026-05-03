"use client";

import clsx from "clsx";
import { useHealthData } from "@/lib/useData";

function statusColor(status: string, ms: number | null) {
  if (status === "down" || status === "error") return "text-cw-red";
  if (ms && ms > 2000) return "text-cw-amber";
  return "text-cw-green";
}

function statusDot(status: string, ms: number | null) {
  return (
    <span
      className={clsx(
        "inline-block w-2 h-2 rounded-full mr-2 flex-shrink-0",
        status === "down" || status === "error"
          ? "bg-cw-red"
          : ms && ms > 2000
          ? "bg-cw-amber"
          : "bg-cw-green"
      )}
    />
  );
}

export function HealthMonitor() {
  const { anchors, loading, checkedAt, refresh } = useHealthData();

  const upCount = anchors.filter((a) => a.status === "up").length;
  const downCount = anchors.filter((a) => a.status === "down" || a.status === "error").length;

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-base text-white">Anchor Health</h2>
          {checkedAt && (
            <p className="text-xs text-cw-muted mt-0.5">Last checked {checkedAt}</p>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-cw-green">{upCount} up</span>
          <span className="text-xs text-cw-red">{downCount} down</span>
          <button
            onClick={refresh}
            disabled={loading}
            className="btn-ghost text-xs"
          >
            {loading ? "Checking..." : "Refresh"}
          </button>
        </div>
      </div>

      {anchors.length === 0 && loading && (
        <p className="text-sm text-cw-muted text-center py-6">
          Pinging anchors...
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {anchors.map((anchor) => (
          <div
            key={anchor.homeDomain}
            className="flex items-center justify-between bg-cw-bg border border-cw-border rounded-lg px-3 py-2.5"
          >
            <div className="flex items-center min-w-0">
              {statusDot(anchor.status, anchor.responseMs)}
              <span className="text-sm text-white truncate">{anchor.name}</span>
            </div>
            <div className="flex items-center gap-2 ml-2 flex-shrink-0">
              {anchor.responseMs !== null && (
                <span className={clsx("text-xs font-mono", statusColor(anchor.status, anchor.responseMs))}>
                  {anchor.responseMs}ms
                </span>
              )}
              <span
                className={clsx(
                  "text-xs",
                  statusColor(anchor.status, anchor.responseMs)
                )}
              >
                {anchor.status === "up" ? "UP" : "DOWN"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}