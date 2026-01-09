import { Surah } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, RefreshCcw } from "lucide-react";

interface GameScreenProps {
  currentSurah: Surah;
  options: Surah[];
  score: number;
  onAnswer: (surah: Surah) => void;
}

export const GameScreen = ({ currentSurah, options, score, onAnswer }: GameScreenProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    // Reset state for new question
    setIsPlaying(false);
    setAudioError(false);
    
    // Stop previous audio if any
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
    }

    if (currentSurah.audio) {
        const audio = new Audio(currentSurah.audio);
        audioRef.current = audio;
        
        audio.addEventListener('ended', () => setIsPlaying(false));
        audio.addEventListener('error', () => {
            setAudioError(true);
            setIsPlaying(false);
        });

        // Attempt auto-play
        audio.play()
            .then(() => setIsPlaying(true))
            .catch((err) => {
                console.warn("Auto-play prevented", err);
                setIsPlaying(false);
            });

        return () => {
            audio.pause();
            audio.removeEventListener('ended', () => setIsPlaying(false));
        };
    }
  }, [currentSurah]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
    } else {
        audioRef.current.play().catch(() => setAudioError(true));
        setIsPlaying(true);
    }
  };

  const replayAudio = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().then(() => setIsPlaying(true));
      }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] p-4 max-w-2xl mx-auto w-full">
      <div className="w-full flex justify-between items-center mb-8 px-2">
        <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 text-sm font-mono text-indigo-200">
            Surah #{currentSurah.nomor}
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 text-sm font-mono text-pink-300 font-bold">
            Score: {score}
        </div>
      </div>

      <motion.div
        key={currentSurah.nomor}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full text-center space-y-6 mb-12"
      >
         <Card className="p-8 md:p-12 bg-gradient-to-br from-white/10 to-white/5 border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent opacity-50" />
            
            {/* Audio Controls */}
            <div className="absolute top-4 right-4 flex gap-2">
                <Button 
                    size="icon" 
                    variant="ghost" 
                    className="h-8 w-8 rounded-full hover:bg-white/10 text-indigo-200"
                    onClick={replayAudio}
                    title="Replay Audio"
                >
                    <RefreshCcw className="w-4 h-4" />
                </Button>
                <Button 
                    size="icon" 
                    variant="ghost" 
                    className={cn(
                        "h-8 w-8 rounded-full hover:bg-white/10", 
                        isPlaying ? "text-pink-400 animate-pulse" : "text-indigo-200"
                    )}
                    onClick={toggleAudio}
                    title={isPlaying ? "Pause" : "Play"}
                >
                    {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </Button>
            </div>

            <h2 className="text-xl md:text-2xl text-indigo-200 mb-2 font-light">
                What is the name of this Surah?
            </h2>
            <div className="my-6">
                <span className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 drop-shadow-2xl">
                    {currentSurah.nomor}
                </span>
            </div>
            <div className="space-y-1">
                 {/* Visual Audio Wave if playing */}
                 <div className="h-6 flex items-center justify-center gap-1 mb-2">
                    {isPlaying && (
                        <>
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-1 bg-pink-400 rounded-full"
                                    animate={{ height: [4, 16, 4] }}
                                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                                />
                            ))}
                        </>
                    )}
                 </div>
                 <p className="text-sm text-indigo-300/80">Meaning: "{currentSurah.arti}"</p>
                 <p className="text-xs text-indigo-400/60 uppercase tracking-widest">{currentSurah.tempat_turun} • {currentSurah.jumlah_ayat} Ayahs</p>
            </div>
         </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        <AnimatePresence mode="popLayout">
            {options.map((option, idx) => (
            <motion.div
                key={option.nomor}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
            >
                <Button
                    variant="secondary"
                    className="w-full h-auto py-6 text-lg font-medium justify-between hover:bg-white/20 bg-white/10 border-white/5 text-white group relative overflow-hidden"
                    onClick={() => onAnswer(option)}
                >
                    <span className="z-10 bg-indigo-950/50 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono text-indigo-300 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                        {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="z-10 flex-1 text-center font-bold tracking-wide">{option.nama_latin}</span>
                    <span className="z-10 opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 text-xs font-arabic">{option.nama}</span>
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/0 to-pink-500/0 group-hover:from-pink-500/10 group-hover:via-purple-500/10 group-hover:to-indigo-500/10 transition-all duration-500" />
                </Button>
            </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
