"use client";
import React from "react";
import { classNames } from "@/lib/utils";

export function Coin({ flipping, result }: { flipping: boolean, result?: "HEADS" | "TAILS" | null }) {
  return (
    <div className="flex flex-col items-center justify-center my-6">
      <div 
        className={classNames(
          "w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] sm:border-[4px] border-brand-purple-dark text-brand-purple flex items-center justify-center bg-surface shadow-[0_0_25px_rgba(107,70,193,0.4)] transition-all duration-500",
          flipping && "animate-flip"
        )}
      >
        <div className="text-3xl sm:text-5xl font-bold font-mono">
          {flipping ? "?" : result === "HEADS" ? "H" : result === "TAILS" ? "T" : "?"}
        </div>
      </div>
    </div>
  );
}
