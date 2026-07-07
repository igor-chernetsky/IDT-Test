const API_BASE = '';

export async function fetchStates() {
  const res = await fetch(`${API_BASE}/states`);
  if (!res.ok) throw new Error('Failed to fetch states');
  return res.json();
}

export async function fetchState(name) {
  const res = await fetch(`${API_BASE}/state/${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error('Failed to fetch state');
  return res.json();
}
