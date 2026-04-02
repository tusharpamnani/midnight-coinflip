"use client";
import React, { useState } from "react";
import { Lock, ChevronDown, ChevronUp } from "lucide-react";
import { truncateHash } from "@/lib/utils";

export function CommitCard({ commitHash, loading }: { commitHash: string | null, loading: boolean }) {
  const [showFull, setShowFull] = useState(false);

  if (!commitHash && !loading) return null;
  
  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 animate-slide-up w-full relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-[50px] -mr-10 -mt-10 pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-brand-purple/20 text-brand-purple rounded-xl">
          <Lock className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-semibold tracking-wide">Blockchain Commitment</h3>
      </div>
      
      {loading ? (
        <div className="flex gap-2 items-center text-muted font-mono text-sm">
          <span className="w-4 h-4 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
          Writing to Midnight...
        </div>
      ) : (
        <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-foreground overflow-hidden border border-white/5 transition-all hover:bg-black/60 relative">
          <div className="flex justify-between items-center gap-4">
            <span className="text-brand-purple/90 break-all select-all flex-1">
              {showFull ? commitHash : truncateHash(commitHash!)}
            </span>
            <button 
              onClick={() => setShowFull(!showFull)}
              className="text-muted hover:text-white flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {showFull ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
