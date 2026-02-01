"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "0.375rem",
        backgroundColor: "var(--foreground)",
        color: "var(--background)",
        border: "none",
        cursor: "pointer",
        position: "fixed",
        top: "1rem",
        right: "1rem",
      }}
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}
