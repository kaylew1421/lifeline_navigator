"use client";

import { useRouter } from "next/navigation";

export default function SafetyHomePage() {
  const router = useRouter();

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "1.5rem",
        justifyContent: "space-between"
      }}
    >
      <header>
        <div style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#22c55e" }}>
          Lifeline
        </div>
        <h1 style={{ marginTop: "0.25rem", fontSize: "1.25rem", fontWeight: 600 }}>
          Safety mode
        </h1>
        <p style={{ marginTop: "0.25rem", fontSize: "0.85rem", color: "#94a3b8" }}>
          You are in the hidden safety space. You can start a discreet safety session or manage trusted contacts.
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <button
          onClick={() => router.push("/safety/text")}
          style={{
            padding: "0.9rem 1rem",
            borderRadius: "1rem",
            border: "1px solid rgba(148,163,184,0.4)",
            background: "linear-gradient(135deg, #0f172a, #020617)",
            textAlign: "left"
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Start text safety session</div>
          <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
            Quiet chat-style support if you cannot talk out loud.
          </div>
        </button>

        <button
          onClick={() => router.push("/safety/voice")}
          style={{
            padding: "0.9rem 1rem",
            borderRadius: "1rem",
            border: "1px solid rgba(148,163,184,0.4)",
            background: "linear-gradient(135deg, #020617, #111827)",
            textAlign: "left"
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Start voice safety session</div>
          <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
            Call-like experience that can be held to your ear like a normal call.
          </div>
        </button>

        <button
          onClick={() => router.push("/contacts")}
          style={{
            padding: "0.85rem 1rem",
            borderRadius: "0.9rem",
            border: "1px solid rgba(148,163,184,0.35)",
            background: "#020617",
            textAlign: "left"
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Trusted contacts</div>
          <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
            Add or edit the people you trust to check on you.
          </div>
        </button>

        <button
          onClick={() => router.push("/settings")}
          style={{
            padding: "0.85rem 1rem",
            borderRadius: "0.9rem",
            border: "1px solid rgba(148,163,184,0.35)",
            background: "#020617",
            textAlign: "left"
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Safety triggers & codes</div>
          <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
            Configure your PINs, escape code, and secret phrases.
          </div>
        </button>
      </div>

      <footer style={{ fontSize: "0.7rem", color: "#64748b", textAlign: "center" }}>
        Lifeline Navigator is a support tool, not a replacement for emergency services.
        If you are in immediate danger, call your local emergency number.
      </footer>
    </div>
  );
}
