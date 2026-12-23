import { RoleType } from "../types";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/demo";

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  [key: string]: any;
}

export interface ApiLoadingState {
  pendingCount: number;
  hasConnectedOnce: boolean;
}

type ApiLoadingListener = (state: ApiLoadingState) => void;

const loadingListeners = new Set<ApiLoadingListener>();
let pendingCount = 0;
let hasConnectedOnce = false;

function notifyLoadingListeners() {
  const snapshot: ApiLoadingState = { pendingCount, hasConnectedOnce };
  loadingListeners.forEach((listener) => listener(snapshot));
}

export function getApiLoadingState(): ApiLoadingState {
  return { pendingCount, hasConnectedOnce };
}

export function subscribeApiLoading(listener: ApiLoadingListener): () => void {
  loadingListeners.add(listener);
  listener(getApiLoadingState());
  return () => {
    loadingListeners.delete(listener);
  };
}

export async function apiFetch(input: string, init?: RequestInit): Promise<Response> {
  pendingCount += 1;
  notifyLoadingListeners();
  try {
    const res = await fetch(input, init);
    hasConnectedOnce = true;
    return res;
  } finally {
    pendingCount = Math.max(0, pendingCount - 1);
    notifyLoadingListeners();
  }
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {},
  demoRole: RoleType | string = "super_admin"
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-demo-role": demoRole,
    ...((options.headers as Record<string, string>) || {}),
  };

  pendingCount += 1;
  notifyLoadingListeners();

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });
    const data = await res.json();
    hasConnectedOnce = true;
    return data;
  } catch (err: any) {
    if (err?.name === "AbortError") return { success: false, error: "Request cancelled" };
    console.error("API Request Error:", err);
    return {
      success: false,
      error: err?.message || "Unknown error",
      message: "Connecting to the demo server. Please wait a moment and try again.",
    };
  } finally {
    pendingCount = Math.max(0, pendingCount - 1);
    notifyLoadingListeners();
  }
}

export const api = {
  getRoles: (role?: string) => apiRequest("/roles", {}, role),
  getUsers: (role?: string) => apiRequest("/users", {}, role),
  updateUserRole: (id: number | string, newRole: string, role?: string) =>
    apiRequest(`/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role: newRole }) }, role),
  getDashboard: (role?: string) => apiRequest("/dashboard", {}, role),
  getDocuments: (params: Record<string, string> = {}, role?: string) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/documents${query ? `?${query}` : ""}`, {}, role);
  },
  getDocumentById: (id: number | string, role?: string) => apiRequest(`/documents/${id}`, {}, role),
  createDocument: (docData: any, role?: string) =>
    apiRequest("/documents", { method: "POST", body: JSON.stringify(docData) }, role),
  updateDocument: (id: number | string, docData: any, role?: string) =>
    apiRequest(`/documents/${id}`, { method: "PUT", body: JSON.stringify(docData) }, role),
  deleteDocument: (id: number | string, role?: string) =>
    apiRequest(`/documents/${id}`, { method: "DELETE" }, role),
  assignCoordinator: (id: number | string, assignData: any, role?: string) =>
    apiRequest(`/documents/${id}/assign-coordinator`, { method: "POST", body: JSON.stringify(assignData) }, role),
  acknowledgeDocument: (id: number | string, role?: string) =>
    apiRequest(`/documents/${id}/acknowledge`, { method: "POST" }, role),
  submitMeetingReport: (id: number | string, reportData: any, role?: string) =>
    apiRequest(`/documents/${id}/meeting-report`, { method: "POST", body: JSON.stringify(reportData) }, role),
  completeDocument: (id: number | string, role?: string) =>
    apiRequest(`/documents/${id}/complete`, { method: "POST" }, role),
  getVehicles: (role?: string) => apiRequest("/vehicles", {}, role),
  assignVehicle: (assignData: any, role?: string) =>
    apiRequest("/vehicles/assign", { method: "POST", body: JSON.stringify(assignData) }, role),
  getEquipments: (role?: string) => apiRequest("/equipments", {}, role),
  borrowEquipment: (borrowData: any, role?: string) =>
    apiRequest("/equipments/borrow", { method: "POST", body: JSON.stringify(borrowData) }, role),
  returnEquipment: (id: number | string, role?: string) =>
    apiRequest(`/equipments/borrowings/${id}/return`, { method: "POST" }, role),
  getLogs: (role?: string) => apiRequest("/logs", {}, role),
  resetDemoData: () => apiRequest("/reset", { method: "POST" }),
};

