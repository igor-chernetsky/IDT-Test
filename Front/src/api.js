function toApiPath(detailUrl) {
  return new URL(detailUrl, window.location.origin).pathname;
}

export async function fetchStates() {
  const res = await fetch('/states');
  if (!res.ok) throw new Error('Failed to fetch states');
  return res.json();
}

export async function fetchStateDetail(detailUrl) {
  const res = await fetch(toApiPath(detailUrl));
  if (!res.ok) throw new Error('Failed to fetch state');
  return res.json();
}
