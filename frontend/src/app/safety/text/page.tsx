"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const ESCAPE_CODE = "4132"; // TODO: load from backend / settings later

type Message = {
  id: number;
  from: "user" | "bot";
  text: string;
};

export default function TextSafetySessionPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "bot",
      text:
        "You’re in a discreet text safety session. I will check in with you using short questions. " +
        "If you need to exit quickly, tap the 123 icon and enter your escape code."
    },
    {
      id: 2,
      from: "bot",
      text: "To start, are you currently feeling unsafe? You can answer yes, no, or type anything."
    }
  ]);
  const [input, setInput] = useState("");
  const [showKeypad, setShowKeypad] = useState(false);
  const [escapeInput, setEscapeInput] = useState("");

  const addMessage = (from: "user" | "bot", text: string) => {
    setMessages(prev => [
      ...prev,
      { id: prev.length ? prev[prev.length - 1].id + 1 : 1, from, text }
    ]);
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    addMessage("user", trimmed);
    setInput("");

    const lower = trimmed.toLowerCase();

    // Very simple mock logic for now – later this will call the backend.
    if (["yes", "yeah", "y"].includes(lower)) {
      addMessage(
        "bot",
        "Thank you for telling me. Do you want me to keep checking in with you for a little while?"
      );
    } else if (["no", "nah", "n"].includes(lower)) {
      addMessage(
        "bot",
        "I’m glad you’re feeling okay right now. I can stay with you if things change."
      );
    } else {
      addMessage(
        "bot",
        "I hear you. You can keep typing, or just answer with yes or no if that’s easier."
      );
    }
  };

  const handleEscapeDigit = (digit: string) => {
    if (digit === "C") {
      setEscapeInput("");
      return;
    }

    const next = escapeInput + digit;
    setEscapeInput(next);

    // Once we have at least as many digits as ESCAPE_CODE, check it
    if (next.length >= ESCAPE_CODE.length) {
      if (next === ESCAPE_CODE) {
        // Logically we'd also tell the backend the session ended via escape.
        setEscapeInput("");
        setShowKeypad(false);
        router.push("/decoy/calc");
      } else {
        // Wrong escape sequence – silently reset so nothing looks strange.
        setEscapeInput("");
      }
    }
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "1rem"
      }}
    >
      {/* Header */}
      <header
        style={{
          marginBottom: "0.75rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div>
          <div
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#22c55e"
            }}
          >
            Lifeline
          </div>
          <h1 style={{ marginTop: "0.2rem", fontSize: "1.05rem", fontWeight: 600 }}>
            Text safety session
          </h1>
        </div>
        <button
          onClick={() => router.push("/decoy/calc")}
          style={{
            fontSize: "0.7rem",
            padding: "0.35rem 0.7rem",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.5)",
            background: "transparent",
            color: "#e5e7eb"
          }}
        >
          Exit
        </button>
      </header>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          borderRadius: "0.9rem",
          border: "1px solid rgba(148,163,184,0.35)",
          padding: "0.75rem",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem"
        }}
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
              maxWidth: "80%",
              padding: "0.55rem 0.7rem",
              borderRadius:
                msg.from === "user"
                  ? "0.9rem 0.9rem 0.1rem 0.9rem"
                  : "0.9rem 0.9rem 0.9rem 0.1rem",
              background:
                msg.from === "user"
                  ? "linear-gradient(135deg, #22c55e, #16a34a)"
                  : "#020617",
              color: msg.from === "user" ? "#022c22" : "#e5e7eb",
              fontSize: "0.85rem"
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input row */}
      <div style={{ marginTop: "0.75rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          {/* Escape keypad toggle */}
          <button
            onClick={() => setShowKeypad(prev => !prev)}
            style={{
              width: "2.2rem",
              height: "2.2rem",
              borderRadius: "999px",
              border: "1px solid rgba(148,163,184,0.6)",
              background: "#020617",
              color: "#e5e7eb",
              fontSize: "0.85rem"
            }}
          >
            123
          </button>

          {/* Text input */}
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type here if it’s safe to do so…"
            style={{
              flex: 1,
              borderRadius: "999px",
              border: "1px solid rgba(148,163,184,0.5)",
              background: "#020617",
              color: "#e5e7eb",
              padding: "0.6rem 0.9rem",
              fontSize: "0.85rem"
            }}
          />

          <button
            onClick={handleSend}
            style={{
              padding: "0.6rem 0.9rem",
              borderRadius: "999px",
              border: "none",
              background: "#22c55e",
              color: "#022c22",
              fontSize: "0.85rem",
              fontWeight: 600
            }}
          >
            Send
          </button>
        </div>

        {/* Escape keypad */}
        {showKeypad && (
          <div
            style={{
              marginTop: "0.6rem",
              borderRadius: "0.9rem",
              border: "1px solid rgba(148,163,184,0.4)",
              padding: "0.6rem"
            }}
          >
            <div
              style={{
                fontSize: "0.7rem",
                color: "#94a3b8",
                marginBottom: "0.4rem"
              }}
            >
              Enter your numeric escape code. If it matches, this screen will switch
              back to the calculator.
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.4rem"
              }}
            >
              {["1","2","3","4","5","6","7","8","9","C","0"].map(key => (
                <button
                  key={key}
                  onClick={() => handleEscapeDigit(key)}
                  style={{
                    padding: "0.55rem 0",
                    borderRadius: "0.75rem",
                    border: "1px solid rgba(148,163,184,0.4)",
                    background: "#020617",
                    color: "#e5e7eb",
                    fontSize: "0.9rem",
                    fontWeight: 500
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
