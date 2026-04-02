"use client";
import React, { useState } from "react";
import { truncateHash } from "@/lib/utils";

export function CommitCard({ commitHash, loading }: { commitHash: string | null, loading: boolean }) {
  const [showFull, setShowFull] = useState(false);

  if (!commitHash && !loading) return null;
  
  return (
    <div className="bg-surface rounded-xl p-5 border border-brand-purple-dark/30 animate-slide-up mb-4 mx-auto w-full shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xl">🔐</span>
        <h3 className="text-lg font-semibold text-brand-purple-dark">Commitment Locked</h3>
      </div>
      {loading ? (
        <div className="animate-pulse text-muted font-mono text-sm px-2">Committing system choice...</div>
      ) : (
        <div className="bg-background rounded p-3 font-mono text-sm text-foreground break-all border border-brand-purple-dark/20 flex flex-col gap-2 group">
          <div className="flex justify-between items-center">
            <span className="text-brand-purple">{showFull ? commitHash : truncateHash(commitHash!)}</span>
            <button 
              onClick={() => setShowFull(!showFull)}
              className="text-xs text-muted hover:text-white px-2 py-1 rounded bg-surface transition-colors"
            >
              {showFull ? "Collapse" : "Expand"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
