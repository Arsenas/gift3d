import React from "react";
import "./ui.css";

export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="pill">{children}</span>;
}
