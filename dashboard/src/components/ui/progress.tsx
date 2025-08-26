import * as React from "react";

export function Progress({ value = 0, className }: { value?: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={["w-full h-2 rounded-full bg-zinc-800 overflow-hidden", className].filter(Boolean).join(" ")}>
      <div
        className="h-full bg-accent"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}