"use client";

import { useState, useCallback, useEffect } from "react";
import { api, CorridorResult, HealthResult } from "./api";

export function useCorridorData() {
  const [sendRegion, setSendRegion] = useState("US");
  const [receiveRegion, setReceiveRegion] = useState("NG");
  const [asset, setAsset] = useState("USDC");
  const [results, setResults] = useState<CorridorResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const search = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCorridor({ send: sendRegion, receive: receiveRegion, asset });
      setResults(data.results.filter((r) => !r.error));
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch corridor data");
    } finally {
      setLoading(false);
    }
  }, [sendRegion, receiveRegion, asset]);

  useEffect(() => {
    void search();
  }, [search]);

  return {
    sendRegion, setSendRegion,
    receiveRegion, setReceiveRegion,
    asset, setAsset,
    results, loading, error, lastUpdated,
    refresh: search,
  };
}

export function useHealthData() {
  const [anchors, setAnchors] = useState<HealthResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);

  const check = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getHealth();
      setAnchors(data.anchors);
      setCheckedAt(new Date(data.checkedAt).toLocaleTimeString());
    } catch {
      // silently fail — health is best-effort
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void check();
  }, [check]);

  return { anchors, loading, checkedAt, refresh: check };
}