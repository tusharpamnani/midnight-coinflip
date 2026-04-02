"use client";
import React from "react";

export function VerificationCard({ isVerified, isVisible }: { isVerified: boolean | null, isVisible: boolean }) {
  if (!isVisible) return null;

  return (
    <div className="bg-surface rounded-xl p-5 border border-brand-purple-dark/30 animate-slide-up mx-auto w-full shadow-lg mt-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xl">🛡️</span>
        <h3 className="text-lg font-semibold text-brand-purple-dark">Trust Moment</h3>
      </div>
      
      <div className="text-sm text-foreground/80 space-y-2 mb-4 leading-relaxed">
        <p className="font-semibold mb-1">Why this is fair:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The system committed BEFORE your choice</li>
          <li>The secret was hidden during your choice</li>
          <li>It was revealed AFTER your choice</li>
          <li>The hash matches &rarr; no cheating possible</li>
        </ul>
      </div>

      {isVerified !== null && (
        <div className={`mt-4 p-3 rounded font-mono text-sm border flex items-center justify-center gap-2 font-bold
          ${isVerified ? "bg-success/10 text-success border-success/20" : "bg-error/10 text-error border-error/20"}
        `}>
          {isVerified ? (
            <>
              <span className="text-lg">✅</span> Verified: hash(secret) == commitment
            </>
          ) : (
            <>
              <span className="text-lg">❌</span> Verification Failed: Mismatch!
            </>
          )}
        </div>
      )}
    </div>
  );
}
