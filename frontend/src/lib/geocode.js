const CACHE_KEY = "dispatchflow:geocode:v2";
const CACHE_TTL = 1000 * 60 * 60 * 24 * 7;
const MAP_REGION = import.meta.env.VITE_MAP_REGION || "Accra, Ghana";
const memory = new Map();
let chain = Promise.resolve();
let lastRequestAt = 0;

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
};

const writeCache = (cache) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // storage full or unavailable
  }
};

const requestSlot = async () => {
  const wait = Math.max(0, 1100 - (Date.now() - lastRequestAt));
  if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
  lastRequestAt = Date.now();
};

const serialize = (task) => {
  chain = chain.then(task, task);
  return chain;
};

const search = async (query) => {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", query);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "1");
  url.searchParams.set("addressdetails", "0");

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error("Geocoding unavailable");
  const results = await response.json();
  if (!results.length) return null;
  return {
    lat: Number(results[0].lat),
    lng: Number(results[0].lon),
    label: results[0].display_name,
  };
};

const buildQueries = (address) => {
  const raw = address.trim();
  const withoutNumber = raw.replace(/^\d+[a-z]?\s+/i, "");
  const expanded = withoutNumber.replace(/\bres\.?\s*area\b/i, "Residential Area");
  const hasRegion = raw.toLowerCase().includes(MAP_REGION.split(",")[0].trim().toLowerCase());
  const withRegion = hasRegion ? raw : `${raw}, ${MAP_REGION}`;
  const normalizedWithRegion = hasRegion ? expanded : `${expanded}, ${MAP_REGION}`;

  return [...new Set([withRegion, raw, normalizedWithRegion, expanded])].filter(Boolean);
};

export const geocodeAddress = (address) => {
  const query = String(address || "").trim();
  if (!query) return Promise.resolve(null);

  const key = query.toLowerCase();
  if (memory.has(key)) return Promise.resolve(memory.get(key));

  const cache = readCache();
  const cached = cache[key];
  if (cached && Date.now() - cached.at < CACHE_TTL && cached.value) {
    memory.set(key, cached.value);
    return Promise.resolve(cached.value);
  }

  return serialize(async () => {
    let value = null;
    try {
      for (const candidate of buildQueries(query)) {
        await requestSlot();
        value = await search(candidate);
        if (value) break;
      }
    } catch {
      value = null;
    }
    if (value) {
      memory.set(key, value);
      const next = { ...readCache(), [key]: { at: Date.now(), value } };
      writeCache(next);
    }
    return value;
  });
};
