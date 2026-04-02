"use client";
import React from "react";

export function ResultCard({ 
  result, 
  userChoice 
}: { 
  result: "HEADS" | "TAILS" | null;
  userChoice: "HEADS" | "TAILS" | null;
}) {
  if (!result || !userChoice) return null;

  const isWin = result === userChoice;

  return (
    <div className={`rounded-xl p-6 border animate-slide-up mb-4 mx-auto w-full shadow-lg text-center transition-colors duration-500
      ${isWin ? "bg-success/10 border-success/30" : "bg-error/10 border-error/30"}
    `}>
      <h2 className="text-sm uppercase tracking-widest text-muted mb-2">Final Result</h2>
      <div className="text-3xl font-bold mb-4 font-mono">
        🎯 {result}
      </div>
      <div className={`text-xl font-bold tracking-wide rounded-lg py-2
        ${isWin ? "text-success bg-success/10" : "text-error bg-error/10"}
      `}>
        {isWin ? "YOU WIN" : "YOU LOSE"}
      </div>
    </div>
  );
}
