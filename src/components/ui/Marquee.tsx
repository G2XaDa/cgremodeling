"use client";

import { ReactNode } from "react";

export default function Marquee({
  children,
  speed = 30,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex gap-8 w-max animate-[marquee_var(--speed)_linear_infinite]"
        style={{ "--speed": `${speed}s` } as React.CSSProperties}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
