const TONES = {
  Active: "good", Online: "good", Completed: "good",
  Standby: "info", Planned: "info", "In progress": "info",
  Maintenance: "warn",
  Retired: "off", Offline: "bad", Cancelled: "off",
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge-${TONES[status] ?? "off"}`}>{status}</span>;
}
