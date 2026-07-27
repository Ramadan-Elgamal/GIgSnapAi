import React from "react";

export default function PatternBackground({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative w-full bg-[var(--color-paper)] ${className}`}>
      {/* Noise Texture (Dots) Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-30 blur-[1px]"
        style={{
          backgroundImage: "radial-gradient(circle at 1.5px 1.5px, var(--color-ink) 1.5px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
