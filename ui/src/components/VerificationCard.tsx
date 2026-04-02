"use client";
import React from "react";
import { ShieldCheck, Server, EyeOff, Eye, Scale } from "lucide-react";

export function VerificationCard({ isVerified, isVisible }: { isVerified: boolean | null, isVisible: boolean }) {
  if (!isVisible) return null;

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 animate-slide-up w-full relative mt-4 overflow-hidden border-white/5">
      <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
        <div className="p-2 bg-white/5 text-white/80 rounded-xl">
          <Scale className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold tracking-wide">Trust Validation</h3>
      </div>
      
      <div className="space-y-4 mb-6">
        <div className="flex gap-3 items-start">
          <Server className="w-4 h-4 text-brand-purple mt-0.5 opacity-80" />
          <p className="text-sm font-medium text-white/70 leading-relaxed">System recorded commitment to blockchain <span className="text-white font-bold">BEFORE</span> you guessed.</p>
        </div>
        <div className="flex gap-3 items-start">
          <EyeOff className="w-4 h-4 text-brand-purple mt-0.5 opacity-80" />
          <p className="text-sm font-medium text-white/70 leading-relaxed">The internal payload was kept <span className="text-white font-bold">HIDDEN</span> during your choice.</p>
        </div>
        <div className="flex gap-3 items-start">
          <Eye className="w-4 h-4 text-brand-purple mt-0.5 opacity-80" />
          <p className="text-sm font-medium text-white/70 leading-relaxed">It was unlocked and revealed <span className="text-white font-bold">AFTER</span> your guess was captured.</p>
        </div>
      </div>

      {isVerified !== null && (
        <div className={`mt-2 p-4 rounded-xl font-mono text-sm border flex items-center justify-center gap-3 font-semibold transition-all
          ${isVerified 
            ? "bg-[#48bb78]/10 text-[#48bb78] border-[#48bb78]/20 shadow-[inset_0_0_20px_rgba(72,187,120,0.05)]" 
            : "bg-[#f56565]/10 text-[#f56565] border-[#f56565]/20"}
        `}>
          {isVerified ? (
            <>
              <ShieldCheck className="w-5 h-5" />
              <span>Verified: SHA256(secret) === commitment</span>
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
