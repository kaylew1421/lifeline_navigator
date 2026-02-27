"use client";

import { useState } from "react";

export default function DecoyCalcPage() {
  const [display, setDisplay] = useState("0");

  const handlePress = (value: string) => {
    if (value === "C") {
      setDisplay("0");
      return;
    }
    if (value === "=") {
      try {
        // basic eval for demo only
        // eslint-disable-next-line no-eval
        const result = eval(display.replace(/[^0-9+\-*/.]/g, ""));
        setDisplay(String(result));
      } catch {
        setDisplay("0");
      }
      return;
    }
    setDisplay(prev =>
      prev === "0" ? value : prev + value
    );
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+"
  ];

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "1rem",
        background: "#020617"
      }}
    >
      <div
        style={{
          height: "5rem",
          borderRadius: "0.75rem",
          background: "#020617",
          border: "1px solid rgba(148,163,184,0.4)",
          marginBottom: "1rem",
          padding: "0.75rem",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          fontSize: "1.75rem",
          fontVariantNumeric: "tabular-nums"
        }}
      >
        {display}
      </div>

      <div style={{ marginBottom: "0.5rem", display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={() => handlePress("C")}
          style={{
            border: "none",
            background: "transparent",
            color: "#f97373",
            fontSize: "0.9rem",
            fontWeight: 500
          }}
        >
          C
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0.5rem",
          marginTop: "0.25rem"
        }}
      >
        {buttons.map(b => (
          <button
            key={b}
            onClick={() => handlePress(b)}
            style={{
              padding: "0.9rem 0",
              borderRadius: "0.75rem",
              border: "1px solid rgba(148,163,184,0.4)",
              background: "radial-gradient(circle at 10% 0%, #020617, #020617 40%, #020617 100%)",
              color: "#e5e7eb",
              fontSize: "1.1rem",
              fontWeight: 500
            }}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}
