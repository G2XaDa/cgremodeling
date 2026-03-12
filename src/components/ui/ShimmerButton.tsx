"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function ShimmerButton({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-orange-600 px-7 py-3.5 font-semibold text-white text-sm transition-all hover:shadow-lg hover:shadow-orange-500/25 ${className}`}
    >
      {/* Shimmer sweep */}
      <span className="absolute inset-0 overflow-hidden rounded-xl">
        <span
          className="absolute inset-0 -translate-x-full animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{ animationTimingFunction: "ease-in-out" }}
        />
      </span>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
