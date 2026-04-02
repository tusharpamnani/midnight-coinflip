"use client";

import { useState } from "react";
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
      alert("Failed to commit to blockchain. Please try again.");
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
      
      // Add a slight delay for dramatic effect / cognitive digestion
      await new Promise(r => setTimeout(r, 600));

      const sysResult = await getResult(revSecret);
      setResult(sysResult);

      const verified = await verify(revSecret, commitHash!);
      setIsVerified(verified);
      setGameState("verified");

    } catch (err) {
      console.error(err);
      alert("Verification failed. Please try again.");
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
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-12 pb-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto w-full">
        
        {/* Header */}
        <header className="text-center mb-10 text-brand-purple">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-brand-purple-dark">
            Midnight Coin Flip
          </h1>
          <p className="text-muted text-sm uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
            Live on Preprod Network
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
              className="mt-4 px-8 py-4 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl font-bold tracking-widest text-lg shadow-[0_0_20px_rgba(159,122,234,0.4)] transition-all active:scale-95"
            >
              START FLIP
            </button>
          )}

          <div className="w-full mt-8 flex flex-col gap-4">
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
              <div className="mt-8 flex justify-center animate-fade-in">
                <button 
                  onClick={resetGame}
                  className="px-6 py-2 bg-surface hover:bg-surface/80 border border-brand-purple/50 text-white rounded-lg font-semibold transition-all active:scale-95"
                >
                  PLAY AGAIN
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
