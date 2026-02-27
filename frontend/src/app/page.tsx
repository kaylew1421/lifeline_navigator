"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SAFETY_PIN = "2468"; // placeholder, replace with backend-loaded value
const DECOY_PIN = "0000";  // placeholder, replace with backend-loaded value

export default function PinGatePage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleDigit = (digit: string) => {
    if (pin.length >= 6) return;
    setPin(prev => prev + digit);
    setError("");
  };

  const handleClear = () => {
    setPin("");
    setError("");
  };

  const handleSubmit = () => {
    if (pin === SAFETY_PIN) {
      router.push("/safety");
      return;
    }
    if (pin === DECOY_PIN) {
      router.push("/decoy/calc");
      return;
    }
    setError("Incorrect code");
  };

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
      <header style={{ textAlign: "center", marginTop: "0.5rem" }}>
        <div style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#64748b" }}>
          QuickCalc
        </div>
        <h1 style={{ marginTop: "0.25rem", fontSize: "1.1rem", fontWeight: 600 }}>
          Enter access code
        </h1>
        <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
          For your privacy, this app behaves like a normal calculator.
        </p>
      </header>

      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <div
          style={{
            letterSpacing: "0.4em",
            fontSize: "1.5rem",
            padding: "0.75rem 1rem",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.4)",
            display: "inline-block",
            minWidth: "10rem"
          }}
        >
          {pin.split("").map(() => "•").join("")}
        </div>
        {error && (
          <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#f97373" }}>
            {error}
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
        {["1","2","3","4","5","6","7","8","9","⌫","0","OK"].map(label => (
          <button
            key={label}
            onClick={() => {
              if (label === "⌫") {
                setPin(p => p.slice(0, -1));
                setError("");
              } else if (label === "OK") {
                handleSubmit();
              } else {
                handleDigit(label);
              }
            }}
            style={{
              padding: "0.9rem 0",
              borderRadius: "999px",
              border: "1px solid rgba(148,163,184,0.4)",
              background: "radial-gradient(circle at 10% 0%, #020617, #020617 40%, #0f172a 100%)",
              color: "#e5e7eb",
              fontSize: "1rem",
              fontWeight: 500
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <footer style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <button
          onClick={handleClear}
          style={{
            background: "transparent",
            border: "none",
            color: "#64748b",
            fontSize: "0.75rem",
            textDecoration: "underline",
            cursor: "pointer"
          }}
        >
          Clear
        </button>
      </footer>
    </div>
  );
}
