export default function SettingsPage() {
  return (
    <div style={{ padding: "1.5rem" }}>
      <h1 style={{ fontSize: "1.1rem", fontWeight: 600 }}>Safety triggers & codes</h1>
      <p style={{ fontSize: "0.85rem", color: "#94a3b8", marginTop: "0.5rem" }}>
        This is a placeholder screen. Here you will add controls for:
      </p>
      <ul style={{ fontSize: "0.8rem", color: "#94a3b8", marginTop: "0.5rem", paddingLeft: "1.25rem" }}>
        <li>Safety PIN and decoy PIN</li>
        <li>In-session numeric escape code</li>
        <li>Soft phrase &amp; message for check-in texts</li>
        <li>Distress phrase &amp; message for higher urgency texts</li>
      </ul>
    </div>
  );
}
