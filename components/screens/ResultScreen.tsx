import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RefreshCw, Home } from "lucide-react";
import { motion } from "framer-motion";

interface ResultScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export const ResultScreen = ({ score, highScore, onRestart }: ResultScreenProps) => {
  const isNewHigh = score >= highScore && score > 0;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center space-y-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-sm"
      >
        <Card className="p-8 bg-white/10 border-white/20 backdrop-blur-xl">
          <h2 className="text-2xl font-bold mb-6 text-white">Game Over</h2>
          
          <div className="space-y-2 mb-8">
            <div className="text-sm text-indigo-300 uppercase tracking-widest">Final Score</div>
            <div className="text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-indigo-200">
                {score}
            </div>
            {isNewHigh && (
                 <motion.div 
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="inline-block bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold border border-yellow-500/30"
                 >
                    New High Score!
                 </motion.div>
            )}
          </div>

           <div className="pt-6 border-t border-white/10">
                <Button 
                    onClick={onRestart} 
                    className="w-full gap-2 mb-3" 
                    size="lg"
                    variant="premium"
                >
                    <RefreshCw className="w-5 h-5" />
                    Play Again
                </Button>
           </div>
        </Card>
      </motion.div>
    </div>
  );
};
