export function decodeStateName(raw) {
  return decodeURIComponent(raw.replace(/\+/g, ' '));
}
