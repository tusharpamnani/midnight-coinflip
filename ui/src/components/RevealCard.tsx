"use client";
import React, { useState } from "react";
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
    <div className="bg-surface rounded-xl p-5 border border-brand-purple-dark/30 animate-slide-up mb-4 mx-auto w-full shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xl">🔓</span>
        <h3 className="text-lg font-semibold text-brand-purple-dark">Secret Revealed</h3>
      </div>
      
      {loading ? (
        <div className="animate-pulse text-muted font-mono text-sm px-2">Revealing system secret...</div>
      ) : (
        <div className="bg-background rounded p-3 font-mono text-sm text-foreground break-all border border-brand-purple-dark/20 flex flex-col gap-2">
          <div className="flex justify-between items-center text-brand-purple">
            <span>{truncateHash(secret!)}</span>
            <button 
              onClick={handleCopy}
              className="text-xs text-brand-purple hover:text-white px-2 py-1 rounded bg-surface transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
