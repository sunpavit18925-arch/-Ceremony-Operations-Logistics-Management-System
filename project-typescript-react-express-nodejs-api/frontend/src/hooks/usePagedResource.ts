"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest, getCachedApiResponse } from "@/services/api";

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export function usePagedResource<T>(endpoint: string, role: string, search: string, enabled = true, limit = 25) {
  const [query, setQuery] = useState({ search, page: 1 });
  const paramsString = new URLSearchParams({
    page: String(query.page),
    limit: String(limit),
    search: query.search,
  }).toString();
  const requestPath = `${endpoint}?${paramsString}`;
  const cached = enabled ? getCachedApiResponse<T[]>(requestPath, role) : undefined;

  const [data, setData] = useState<T[]>(() => (cached?.success ? cached.data ?? [] : []));
  const [pagination, setPagination] = useState<PaginationInfo>(() =>
    cached?.success && cached.pagination ? cached.pagination : { page: 1, limit, total: 0, totalPages: 1 }
  );
  const [resolvedKey, setResolvedKey] = useState("");
  const queryKey = JSON.stringify([endpoint, role, query, limit]);
  const loading = enabled && resolvedKey !== queryKey && !cached?.success;
  const [error, setError] = useState("");
  const requestId = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setQuery(previous => previous.search === search ? previous : { search, page: 1 });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const refresh = useCallback((signal?: AbortSignal) => {
    if (!enabled) return Promise.resolve();
    const id = ++requestId.current;
    const silent = Boolean(getCachedApiResponse<T[]>(requestPath, role)?.success);
    return apiRequest<T[]>(requestPath, { signal, silent }, role).then(result => {
      if (signal?.aborted || id !== requestId.current) return;
      if (result.success) {
        setData(result.data ?? []);
        setPagination(result.pagination);
        setError("");
      } else {
        setError(result.message || result.error || "ไม่สามารถโหลดข้อมูลได้");
      }
      setResolvedKey(queryKey);
    });
  }, [enabled, queryKey, requestPath, role]);

  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    const onReset = () => { void refresh(controller.signal); };
    window.addEventListener("demo-data-reset", onReset);
    return () => {
      controller.abort();
      window.removeEventListener("demo-data-reset", onReset);
    };
  }, [refresh]);

  const setPage = useCallback((page: number) => setQuery(previous => ({ ...previous, page })), []);
  return { data, pagination, setPage, refresh, loading, error };
}
