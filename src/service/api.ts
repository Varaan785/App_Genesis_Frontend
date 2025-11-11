// Frontend/MySite/src/services/api.ts
const BASE = ""; // dank Vite-Proxy im Dev leer lassen

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GET ${path} failed: ${res.status} ${text}`);
  }
  return res.json();
}

// spezifische Calls
export const getBackendInfo = () => apiGet<any>("/api/info");
export const getChecklist   = () => apiGet<any>("/api/checklist");
export const getPersons     = () => apiGet<any>("/api/persons");
