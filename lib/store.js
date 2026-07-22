const KEYS = {
  name: "bb_name",
  profile: "bb_profile",
  analysis: "bb_analysis",
  plan: "bb_plan",
  verify: "bb_verify",
  history: "bb_history",
  chat: "bb_chat",
};

export { KEYS };

export function getItem(key, fallback = null) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeItem(key) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function getName() {
  const name = getItem(KEYS.name);
  return typeof name === "string" ? name : "";
}

export function getProfile() {
  return getItem(KEYS.profile, { resumeText: "", targetRole: "" });
}

export function getAnalysis() {
  return getItem(KEYS.analysis);
}

export function getHistory() {
  return getItem(KEYS.history, []);
}

export function appendHistory(entry) {
  const history = getHistory();
  history.push({ ...entry, timestamp: entry.timestamp || new Date().toISOString() });
  setItem(KEYS.history, history);
  return history;
}
