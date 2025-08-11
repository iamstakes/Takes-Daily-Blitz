import { useState, useEffect } from 'react';
import { Trophy, Check, X, ChevronDown, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { FanFingerprintModule } from './FanFingerprintModule';

interface QuestionAnswer {
  question: string;
  userAnswer: string | null;
  correctAnswer: string;
  options: { letter: string; text: string }[];
  isCorrect: boolean;
  points: number;
}

interface GameResultsProps {
  totalScore: number;
  correctAnswers: number;
  totalQuestions: number;
  userAnswers: QuestionAnswer[];
  onRestart: () => void;
  onClaimCollectible: () => void;
}

export function GameResults({ 
  totalScore, 
  correctAnswers, 
  totalQuestions, 
  userAnswers,
  onRestart,
  onClaimCollectible
}: GameResultsProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showAnswers, setShowAnswers] = useState(false);
  
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

  // Animate score counting up
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    const startValue = 0;
    const endValue = correctAnswers;

    const animateScore = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(startValue + (endValue - startValue) * easeOut);
      
      setAnimatedScore(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animateScore);
      }
    };

    // Start animation after a short delay
    const timer = setTimeout(animateScore, 500);
    return () => clearTimeout(timer);
  }, [correctAnswers]);

  const getPerformanceData = () => {
    if (accuracy >= 80) return {
      title: "🔥 Absolute Legend!",
      message: "You dominated this quiz! Sports knowledge on point.",
      gradient: "from-yellow-400 via-orange-500 to-red-500",
      bgGradient: "from-yellow-500/20 to-orange-500/20"
    };
    if (accuracy >= 60) return {
      title: "⭐ Sports Fanatic!",
      message: "Solid performance! You know your sports.",
      gradient: "from-purple-400 via-pink-500 to-purple-600",
      bgGradient: "from-purple-500/20 to-pink-500/20"
    };
    if (accuracy >= 40) return {
      title: "📈 Getting There!",
      message: "Nice try! Keep following sports news.",
      gradient: "from-blue-400 via-cyan-500 to-teal-500",
      bgGradient: "from-blue-500/20 to-cyan-500/20"
    };
    return {
      title: "💪 Keep Grinding!",
      message: "Every pro started somewhere. You got this!",
      gradient: "from-gray-400 via-gray-500 to-gray-600",
      bgGradient: "from-gray-500/20 to-gray-600/20"
    };
  };

  const performance = getPerformanceData();

  const getAnswerText = (options: { letter: string; text: string }[], letter: string | null) => {
    if (!letter) return "No answer";
    const option = options.find(opt => opt.letter === letter);
    return option ? `${letter}. ${option.text}` : letter;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-5xl font-black text-foreground mb-2">
          Quiz Complete!
        </h1>
      </motion.div>

      {/* Score Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className={`p-8 text-center bg-gradient-to-br ${performance.bgGradient} border-0 shadow-2xl`}>
          <div className="space-y-6">
            {/* Trophy Animation */}
            <motion.div 
              className="flex justify-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.4 }}
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${performance.gradient} flex items-center justify-center shadow-lg`}>
                <Trophy className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            {/* Performance Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h2 className={`text-3xl font-black bg-gradient-to-r ${performance.gradient} bg-clip-text text-transparent mb-2`}>
                {performance.title}
              </h2>
              <p className="text-muted-foreground text-lg font-medium">
                {performance.message}
              </p>
            </motion.div>

            {/* Animated Score */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="flex items-center justify-center space-x-4">
                <motion.div 
                  className="text-center"
                  key={animatedScore}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-6xl font-black text-foreground">
                    {animatedScore}
                  </div>
                  <div className="text-xl text-muted-foreground font-medium">
                    / {totalQuestions}
                  </div>
                </motion.div>
              </div>
              
              <Badge 
                variant="secondary" 
                className="text-lg px-4 py-2 font-bold bg-background/50 backdrop-blur-sm"
              >
                {accuracy}% Accuracy
              </Badge>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {/* Fan Fingerprint Module */}
      <FanFingerprintModule />

      {/* Your Answers Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.8 }}
      >
        <Card className="overflow-hidden">
          <div 
            className="p-6 cursor-pointer hover:bg-muted/50 transition-colors flex items-center justify-between"
            onClick={() => setShowAnswers(!showAnswers)}
          >
            <h3 className="text-2xl font-bold text-foreground">Your Answers</h3>
            <motion.div
              animate={{ rotate: showAnswers ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            </motion.div>
          </div>
          
          <AnimatePresence>
            {showAnswers && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ScrollArea className="max-h-96 px-6 pb-6">
                  <div className="space-y-6">
                    {userAnswers.map((answer, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="border-l-4 border-muted pl-6 py-4 space-y-4"
                      >
                        <div>
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="font-bold text-foreground pr-4 leading-tight">
                              {index + 1}. {answer.question}
                            </h4>
                            <div className="flex-shrink-0">
                              {answer.isCorrect ? (
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                                  <Check className="w-5 h-5 text-white" />
                                </div>
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                                  <X className="w-5 h-5 text-white" />
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                Your Answer
                              </p>
                              <p className={`font-medium ${answer.isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {getAnswerText(answer.options, answer.userAnswer)}
                              </p>
                            </div>
                            
                            {!answer.isCorrect && (
                              <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                  Correct Answer
                                </p>
                                <p className="font-medium text-green-600 dark:text-green-400">
                                  {getAnswerText(answer.options, answer.correctAnswer)}
                                </p>
                              </div>
                            )}
                            
                            <div className="pt-1">
                              <Badge variant="outline" className="text-xs">
                                {answer.points} points
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Claim Collectible CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 2.0 }}
        className="space-y-4"
      >
        <div className="p-6 bg-gradient-to-r from-purple-500/10 to-yellow-500/10 rounded-2xl border border-purple-500/20 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">
            🎁 Collectible Earned!
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            You've earned a premium collectible card for completing the quiz
          </p>
        </div>
        
        <Button 
          onClick={onClaimCollectible}
          className="w-full h-16 text-xl font-black rounded-2xl bg-gradient-to-r from-purple-600 to-yellow-600 hover:from-purple-700 hover:to-yellow-700 hover:scale-105 transform transition-all duration-300 shadow-2xl text-white border-0"
          size="lg"
        >
          <Gift className="w-6 h-6 mr-3" />
          Claim Collectible
        </Button>
      </motion.div>
    </div>
  );
}