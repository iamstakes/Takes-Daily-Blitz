import { motion } from 'motion/react';
import { Card } from './ui/card';

interface AnswerOptionProps {
  letter: string;
  text: string;
  onClick: () => void;
  isSelected?: boolean;
  showResult?: boolean;
  isCorrect?: boolean;
  isUserCorrect?: boolean;
}

export function AnswerOption({ 
  letter, 
  text, 
  onClick, 
  isSelected, 
  showResult = false,
  isCorrect = false,
  isUserCorrect = false
}: AnswerOptionProps) {
  
  const getCardStyle = () => {
    if (!showResult) {
      return isSelected 
        ? 'border-fuchsia-500 bg-gradient-to-r from-fuchsia-500/20 to-purple-500/20 glow-effect shadow-lg shadow-fuchsia-500/25' 
        : 'border-purple-500/30 bg-gradient-to-r from-purple-950/40 to-blue-950/30 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/10';
    }
    
    // Show result colors
    if (isSelected && isUserCorrect) {
      return 'border-green-500 bg-gradient-to-r from-green-500/20 to-emerald-500/20 glow-effect shadow-lg shadow-green-500/25'; // User selected and was correct
    }
    if (isSelected && !isUserCorrect) {
      return 'border-red-500 bg-gradient-to-r from-red-500/20 to-rose-500/20 shadow-lg shadow-red-500/25'; // User selected and was wrong
    }
    if (isCorrect && !isSelected) {
      return 'border-green-500 bg-gradient-to-r from-green-500/20 to-emerald-500/20 glow-effect shadow-lg shadow-green-500/25'; // Show correct answer when user was wrong
    }
    
    return 'border-purple-500/20 bg-gradient-to-r from-purple-950/20 to-blue-950/10';
  };

  const getLetterStyle = () => {
    if (!showResult) {
      return isSelected 
        ? 'bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-lg glow-effect' 
        : 'bg-gradient-to-br from-purple-800/50 to-blue-800/50 text-purple-300 border border-purple-500/30';
    }
    
    // Show result colors
    if (isSelected && isUserCorrect) {
      return 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg glow-effect'; // User selected and was correct
    }
    if (isSelected && !isUserCorrect) {
      return 'bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg'; // User selected and was wrong
    }
    if (isCorrect && !isSelected) {
      return 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg glow-effect'; // Show correct answer when user was wrong
    }
    
    return 'bg-gradient-to-br from-purple-800/30 to-blue-800/30 text-purple-400 border border-purple-500/20';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card 
        className={`p-4 cursor-pointer transition-all duration-300 border-2 backdrop-blur-sm relative overflow-hidden ${getCardStyle()}`}
        onClick={onClick}
      >
        {/* Futuristic glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center space-x-3 relative z-10">
          <motion.div 
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${getLetterStyle()}`}
            animate={isSelected ? {
              boxShadow: [
                "0 0 10px rgba(232, 121, 249, 0.5)",
                "0 0 20px rgba(232, 121, 249, 0.8)",
                "0 0 10px rgba(232, 121, 249, 0.5)"
              ]
            } : {}}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {letter}
          </motion.div>
          <span className="text-foreground font-medium">{text}</span>
        </div>
      </Card>
    </motion.div>
  );
}