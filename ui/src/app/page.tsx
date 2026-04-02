"use client";

import { useState } from "react";
import { RefreshCcw, Orbit } from "lucide-react";
import { Coin } from "@/components/Coin";
import { CommitCard } from "@/components/CommitCard";
import { ChoiceButtons } from "@/components/ChoiceButtons";
import { RevealCard } from "@/components/RevealCard";
import { ResultCard } from "@/components/ResultCard";
import { VerificationCard } from "@/components/VerificationCard";
import { commit, reveal, getResult, verify } from "@/lib/api";

type GameState = "idle" | "committed" | "chosen" | "revealed" | "verified";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [loading, setLoading] = useState(false);
  
  const [commitHash, setCommitHash] = useState<string | null>(null);
  const [userChoice, setUserChoice] = useState<"HEADS" | "TAILS" | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [result, setResult] = useState<"HEADS" | "TAILS" | null>(null);
  const [isVerified, setIsVerified] = useState<boolean | null>(null);

  const startFlip = async () => {
    try {
      setLoading(true);
      setGameState("idle");
      setCommitHash(null);
      setUserChoice(null);
      setSecret(null);
      setResult(null);
      setIsVerified(null);

      const hash = await commit();
      setCommitHash(hash);
      setGameState("committed");
    } catch (err) {
      console.error(err);
      alert("Failed to connect to Midnight Network. Please ensure House Node is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleChoice = async (choice: "HEADS" | "TAILS") => {
    try {
      setUserChoice(choice);
      setGameState("chosen");
      setLoading(true);

      const revSecret = await reveal();
      setSecret(revSecret);
      setGameState("revealed");
      
      // Delay for cognitive digestion / dramatic effect
      await new Promise(r => setTimeout(r, 800));

      const sysResult = await getResult(revSecret);
      setResult(sysResult);

      const verified = await verify(revSecret, commitHash!);
      setIsVerified(verified);
      setGameState("verified");

    } catch (err) {
      console.error(err);
      alert("Cryptographic verification failed. Check connection.");
    } finally {
      setLoading(false);
    }
  };

  const resetGame = () => {
    setGameState("idle");
    setCommitHash(null);
    setUserChoice(null);
    setSecret(null);
    setResult(null);
    setIsVerified(null);
  };

  return (
    <main className="min-h-screen relative flex flex-col pt-16 pb-32 px-4 sm:px-6 overflow-x-hidden">
      <div className="max-w-2xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <header className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-purple/20 rounded-full blur-[100px] -z-10 animate-pulse" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#48bb78] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#48bb78]"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">Midnight Preprod Active</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-brand-purple/70">
            Provably Fair
          </h1>
          <p className="text-muted text-sm sm:text-base tracking-[0.1em] font-medium max-w-md mx-auto leading-relaxed">
            A zero-trust cryptographic coin flip powered by Midnight ZK proofs.
          </p>
        </header>

        {/* Main interactive area */}
        <div className="flex flex-col items-center">
          
          <Coin 
            flipping={gameState === "chosen" || gameState === "revealed"} 
            result={gameState === "verified" ? result : null} 
          />

          {gameState === "idle" && !loading && (
            <button 
              onClick={startFlip}
              className="mt-8 px-10 py-5 bg-gradient-to-r from-brand-purple-dark to-brand-purple hover:from-brand-purple hover:to-brand-purple-dark text-white rounded-2xl font-bold tracking-[0.2em] text-lg shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3 group"
            >
              <Orbit className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" />
              START PROTOCOL
            </button>
          )}

          <div className="w-full mt-12 flex flex-col gap-5 perspective-1000">
            {/* 1. Commit Phase */}
            {(gameState !== "idle" || loading) && (
              <CommitCard commitHash={commitHash} loading={loading && gameState === "idle"} />
            )}

            {/* 2. User Choice Phase */}
            {gameState !== "idle" && commitHash && (
              <ChoiceButtons 
                onChoice={handleChoice} 
                disabled={gameState !== "committed"} 
                choice={userChoice} 
              />
            )}

            {/* 3. Reveal Phase */}
            {(gameState === "revealed" || gameState === "verified" || (loading && gameState === "chosen")) && (
              <RevealCard secret={secret} loading={loading && gameState === "chosen"} />
            )}

            {/* 4. Result Phase */}
            {gameState === "verified" && (
              <>
                <ResultCard result={result} userChoice={userChoice} />
                <VerificationCard isVerified={isVerified} isVisible={true} />
              </>
            )}

            {gameState === "verified" && (
              <div className="mt-12 flex justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 glass-panel hover:bg-white/10 text-white rounded-xl font-bold tracking-widest text-sm transition-all duration-300 active:scale-95 flex items-center gap-2 group"
                >
                  <RefreshCcw className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-500" />
                  NEW ROUND
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
