import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Trophy, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface WelcomeScreenProps {
  onStart: () => void;
  highScore: number;
}

export const WelcomeScreen = ({ onStart, highScore }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <div className="inline-block p-4 rounded-full bg-white/10 mb-4 backdrop-blur-md border border-white/20">
            <BookOpen className="w-12 h-12 text-pink-400" />
        </div>
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 drop-shadow-sm">
          Quran Quiz
        </h1>
        <p className="text-lg text-indigo-200">
          Master the names and order of the Surahs
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-sm"
      >
        <Card className="p-6 bg-white/5 border-white/10">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-indigo-200 uppercase tracking-widest text-sm font-semibold">High Score</span>
          </div>
          <div className="text-4xl font-mono font-bold text-white">
            {highScore}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button 
            onClick={onStart} 
            size="lg" 
            variant="premium"
            className="text-lg px-12 py-8 rounded-2xl shadow-purple-500/20 shadow-2xl hover:scale-105 transition-transform"
        >
          <Play className="mr-3 w-6 h-6 fill-current" />
          Start App
        </Button>
      </motion.div>
    </div>
  );
};
