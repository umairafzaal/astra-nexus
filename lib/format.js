export function formatNumber(value, digits = 0) {
  return Number(value).toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function formatDateTime(value) {
  return new Date(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

// A Date in the form that <input type="datetime-local"> needs, in local time
export function toInputDateTime(value) {
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function formatPeriod(minutes) {
  if (minutes < 60 * 3) return `${Math.round(minutes)} min`;
  return `${(minutes / 60).toFixed(1)} h`;
}
