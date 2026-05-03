"use client";

import clsx from "clsx";

const REGIONS = [
  "US", "GB", "EU", "NG", "GH", "KE", "ZA",
  "PH", "IN", "MX", "BR", "AR", "CO", "Global",
];

const ASSETS = ["USDC", "XLM", "USD", "EUR", "NGN", "GHS", "MXN", "BRL", "PHP"];

interface Props {
  sendRegion: string;
  receiveRegion: string;
  asset: string;
  loading: boolean;
  onSendChange: (v: string) => void;
  onReceiveChange: (v: string) => void;
  onAssetChange: (v: string) => void;
  onRefresh: () => void;
}

export function CorridorFilter({
  sendRegion, receiveRegion, asset, loading,
  onSendChange, onReceiveChange, onAssetChange, onRefresh,
}: Props) {
  return (
    <div className="card flex flex-wrap items-end gap-4">
      <div className="flex-1 min-w-[140px]">
        <label className="block text-xs text-cw-muted mb-1.5 uppercase tracking-wider">
          Send from
        </label>
        <select
          value={sendRegion}
          onChange={(e) => onSendChange(e.target.value)}
          className="select w-full"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="text-cw-muted text-xl pb-2">→</div>

      <div className="flex-1 min-w-[140px]">
        <label className="block text-xs text-cw-muted mb-1.5 uppercase tracking-wider">
          Receive in
        </label>
        <select
          value={receiveRegion}
          onChange={(e) => onReceiveChange(e.target.value)}
          className="select w-full"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="flex-1 min-w-[120px]">
        <label className="block text-xs text-cw-muted mb-1.5 uppercase tracking-wider">
          Asset
        </label>
        <select
          value={asset}
          onChange={(e) => onAssetChange(e.target.value)}
          className="select w-full"
        >
          {ASSETS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <button
        onClick={onRefresh}
        disabled={loading}
        className="btn-primary"
      >
        {loading ? "Fetching..." : "Compare"}
      </button>
    </div>
  );
}