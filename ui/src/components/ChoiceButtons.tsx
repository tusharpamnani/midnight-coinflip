"use client";
import React from "react";

export function ChoiceButtons({ 
  onChoice, 
  disabled, 
  choice 
}: { 
  onChoice: (choice: "HEADS" | "TAILS") => void; 
  disabled: boolean;
  choice: "HEADS" | "TAILS" | null;
}) {
  return (
    <div className="flex gap-4 justify-center my-6 animate-slide-up w-full">
      <button
        onClick={() => onChoice("HEADS")}
        disabled={disabled}
        className={`flex-1 py-4 rounded-xl font-bold tracking-widest text-lg transition-all
          ${disabled 
            ? choice === "HEADS" ? "bg-brand-purple text-white shadow-[0_0_15px_rgba(159,122,234,0.5)] border border-brand-purple" : "bg-surface text-muted cursor-not-allowed opacity-40 border border-transparent"
            : "bg-surface hover:bg-brand-purple-dark text-white active:scale-95 border border-brand-purple-dark/30 hover:border-brand-purple-dark hover:shadow-lg"
          }
        `}
      >
        HEADS
      </button>
      <button
        onClick={() => onChoice("TAILS")}
        disabled={disabled}
        className={`flex-1 py-4 rounded-xl font-bold tracking-widest text-lg transition-all
          ${disabled 
            ? choice === "TAILS" ? "bg-brand-purple text-white shadow-[0_0_15px_rgba(159,122,234,0.5)] border border-brand-purple" : "bg-surface text-muted cursor-not-allowed opacity-40 border border-transparent"
            : "bg-surface hover:bg-brand-purple-dark text-white active:scale-95 border border-brand-purple-dark/30 hover:border-brand-purple-dark hover:shadow-lg"
          }
        `}
      >
        TAILS
      </button>
    </div>
  );
}
