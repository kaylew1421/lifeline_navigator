import "./../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "QuickCalc",
  description: "Utility app"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main
          style={{
            width: "100%",
            maxWidth: 420,
            height: "100vh",
            margin: "0 auto",
            background: "#020617",
            borderRadius: "1.5rem",
            border: "1px solid rgba(148,163,184,0.3)",
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(15,23,42,0.7)"
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
