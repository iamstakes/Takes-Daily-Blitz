import { CheckCircle, XCircle, Clock, Bot } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface Question {
  id: number;
  question: string;
  options: { letter: string; text: string }[];
  correctAnswer: string;
  points: number;
  imageUrl: string;
  backstory: string;
}

interface QuestionResultProps {
  isCorrect: boolean;
  isTimeUp: boolean;
  question: Question;
  selectedAnswer: string | null;
  pointsEarned: number;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function QuestionResult({ 
  isCorrect, 
  isTimeUp, 
  question,
  selectedAnswer, 
  pointsEarned, 
  onNext, 
  isLastQuestion 
}: QuestionResultProps) {
  const getResultIcon = () => {
    if (isTimeUp) return <Clock className="w-8 h-8 text-yellow-500" />;
    if (isCorrect) return <CheckCircle className="w-8 h-8 text-green-500" />;
    return <XCircle className="w-8 h-8 text-red-500" />;
  };

  const getResultTitle = () => {
    if (isTimeUp) return "Time's Up!";
    if (isCorrect) return "Correct!";
    return "Wrong Answer";
  };

  const getResultTitleColor = () => {
    if (isTimeUp) return "text-yellow-500";
    if (isCorrect) return "text-green-500";
    return "text-red-500";
  };

  const handleAskCommish = () => {
    // This would integrate with an AI assistant in a real app
    alert("This would connect you to the AI Commish for more detailed analysis and context about this sports topic!");
  };

  const correctAnswerText = question.options.find(opt => opt.letter === question.correctAnswer)?.text || '';

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Main Story Card */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-card to-card/80 shadow-lg">
        <div className="p-8 space-y-6">
          {/* Header with Result */}
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              {getResultIcon()}
            </div>
            <h2 className={`text-2xl font-bold ${getResultTitleColor()}`}>
              {getResultTitle()}
            </h2>
            
            {/* Points Display */}
            {pointsEarned > 0 && (
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                <span className="text-green-500 font-semibold">+{pointsEarned} points</span>
              </div>
            )}
            
            {/* Show correct answer if user was wrong */}
            {!isCorrect && !isTimeUp && (
              <div className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Correct answer:</span> {correctAnswerText}
              </div>
            )}
          </div>

          {/* The Backstory Section */}
          <div className="bg-muted/50 rounded-xl p-6 space-y-4 border border-border/50">
            <div className="flex items-center space-x-2">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="text-lg font-bold text-foreground">The Backstory</h3>
            </div>
            
            <p className="text-foreground leading-relaxed text-[15px]">
              {question.backstory}
            </p>
          </div>

          {/* AI Assistant Button */}
          <button
            onClick={handleAskCommish}
            className="w-full h-12 text-base font-semibold rounded-xl border-2 bg-transparent relative overflow-hidden group transition-all duration-300 hover:shadow-lg"
            style={{
              background: 'transparent',
              borderImage: 'linear-gradient(135deg, #8B5CF6, #A855F7, #C084FC) 1',
              border: '2px solid transparent',
              backgroundImage: 'linear-gradient(oklch(0.145 0 0), oklch(0.145 0 0)), linear-gradient(135deg, #8B5CF6, #A855F7, #C084FC)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
            }}
          >
            <span 
              className="flex items-center justify-center space-x-2 relative z-10"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #A855F7, #C084FC)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center justify-center"
              >
                <Bot className="w-4 h-4" style={{ color: '#A855F7' }} />
              </motion.div>
              <span>Ask Commish for more context</span>
            </span>
            
            {/* Hover effect background */}
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #A855F7, #C084FC)',
              }}
            />
          </button>

          {/* Action Button */}
          <Button 
            onClick={onNext} 
            className="w-full h-12 text-base font-semibold rounded-xl shadow-sm"
            size="lg"
          >
            {isLastQuestion ? 'View Results' : 'Next Question'}
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/20 to-transparent rounded-tr-full"></div>
      </Card>
    </div>
  );
}