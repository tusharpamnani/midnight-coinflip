"use client";
import React, { useState } from "react";
import { Unlock, Copy, Check } from "lucide-react";
import { truncateHash } from "@/lib/utils";

export function RevealCard({ secret, loading }: { secret: string | null, loading: boolean }) {
  const [copied, setCopied] = useState(false);

  if (!secret && !loading) return null;

  const handleCopy = () => {
    if (secret) {
      navigator.clipboard.writeText(secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 animate-slide-up w-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-[50px] -mr-10 -mt-10 pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-brand-blue/20 text-brand-blue rounded-xl">
          <Unlock className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-semibold tracking-wide">House Secret Revealed</h3>
      </div>
      
      {loading ? (
        <div className="flex gap-2 items-center text-muted font-mono text-sm">
          <span className="w-4 h-4 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
          Unmasking payload...
        </div>
      ) : (
        <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-foreground overflow-hidden border border-white/5 flex flex-col gap-2 transition-all hover:bg-black/60">
          <div className="flex justify-between items-center text-brand-blue/90 gap-4">
            <span className="break-all select-all flex-1">{truncateHash(secret!)}</span>
            <button 
              onClick={handleCopy}
              className="text-white hover:text-brand-blue flex items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-brand-blue/20 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-brand-blue" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
