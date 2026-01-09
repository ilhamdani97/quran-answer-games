"use client";

import { useQuranGame } from "@/hooks/useQuranGame";
import { WelcomeScreen } from "@/components/screens/WelcomeScreen";
import { GameScreen } from "@/components/screens/GameScreen";
import { ResultScreen } from "@/components/screens/ResultScreen";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { gameState, score, highScore, currentSurah, options, startGame, answer } = useQuranGame();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center relative overflow-hidden p-4">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/20 rounded-full blur-[120px]" />
            <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-pink-500/10 rounded-full blur-[100px]" />
        </div>

        {gameState === 'LOADING' && (
            <div className="flex flex-col items-center space-y-4">
                <Loader2 className="w-12 h-12 text-indigo-400 animate-spin" />
                <p className="text-indigo-200 animate-pulse font-medium tracking-wide">Loading Surahs...</p>
            </div>
        )}

        {gameState === 'START' && (
            <WelcomeScreen onStart={startGame} highScore={highScore} />
        )}

        {gameState === 'PLAYING' && currentSurah && (
            <GameScreen 
                currentSurah={currentSurah} 
                options={options} 
                score={score} 
                onAnswer={answer} 
            />
        )}

        {gameState === 'GAME_OVER' && (
            <ResultScreen 
                score={score} 
                highScore={highScore} 
                onRestart={startGame} 
            />
        )}
    </main>
  );
}
