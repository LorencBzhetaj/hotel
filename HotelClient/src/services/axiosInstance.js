import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

// ── In-memory GET cache (30s TTL) ──────────────────────────────────────────
// Prevents redundant API calls when multiple components mount simultaneously
// (e.g., BookingInquiry and Rooms both calling getRooms at the same time)
const _cache = new Map();
const CACHE_TTL = 30_000; // 30 seconds

axiosInstance.interceptors.request.use((config) => {
  if (config.method?.toLowerCase() === "get") {
    const key = config.baseURL + config.url;
    const cached = _cache.get(key);
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      // Return cached result by throwing a special "cancel" with the data
      config._cachedData = cached.data;
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => {
    // Cache successful GET responses
    if (response.config.method?.toLowerCase() === "get") {
      const key = response.config.baseURL + response.config.url;
      _cache.set(key, { data: response.data, ts: Date.now() });
    }
    return response;
  },
  (error) => {
    // If cached data was set, short-circuit with it
    if (error.config?._cachedData) {
      return Promise.resolve({ data: error.config._cachedData, status: 200, config: error.config });
    }
    // Auto-logout on 401
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

/** Call this after any mutation (create/edit/delete) to bust the cache */
export function bustCache(urlFragment) {
  for (const key of _cache.keys()) {
    if (!urlFragment || key.includes(urlFragment)) _cache.delete(key);
  }
}

export default axiosInstance;
