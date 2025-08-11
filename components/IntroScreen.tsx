import { Play, BookOpen, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface IntroScreenProps {
  onStartQuiz: () => void;
  onCatchMeUp: () => void;
}

export function IntroScreen({ onStartQuiz, onCatchMeUp }: IntroScreenProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card className="relative overflow-hidden bg-gradient-to-br from-card/90 to-card/70 shadow-xl border-purple-500/20 backdrop-blur-sm glow-effect-purple">
          {/* Enhanced Futuristic Background Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-l from-fuchsia-500/20 to-purple-500/10 rounded-full blur-2xl"
            />
            <motion.div
              animate={{
                rotate: [360, 0],
                scale: [1.2, 1, 1.2],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -bottom-16 -left-16 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-cyan-500/10 rounded-full blur-2xl"
            />
            
            {/* Digital Grid Effect */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full bg-gradient-to-br from-transparent via-purple-500/10 to-transparent" 
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(232, 121, 249, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(232, 121, 249, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
            </div>
          </div>
          
          <div className="p-8 space-y-8 relative z-10">
          {/* Header Section */}
          <div className="text-center space-y-6">
            {/* App Icon/Logo Area */}
            <motion.div 
              className="flex justify-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl glow-effect"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(232, 121, 249, 0.5)",
                    "0 0 30px rgba(232, 121, 249, 0.8)",
                    "0 0 20px rgba(232, 121, 249, 0.5)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
            
            {/* Main Headline */}
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.h1 
                className="text-4xl font-bold text-foreground glow-effect"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(232, 121, 249, 0.5)",
                    "0 0 20px rgba(232, 121, 249, 0.8)",
                    "0 0 10px rgba(232, 121, 249, 0.5)"
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Daily Blitz
              </motion.h1>
              <Badge variant="outline" className="text-sm border-purple-500/50 bg-purple-950/30 text-purple-300 glow-effect-purple">
                Sports Trivia Challenge
              </Badge>
            </motion.div>
            
            {/* Introductory Text */}
            <motion.p 
              className="text-muted-foreground leading-relaxed text-base px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Ready to test your sports knowledge? You have <span className="font-semibold text-fuchsia-400 glow-effect">60 seconds</span> to answer <span className="font-semibold text-fuchsia-400 glow-effect">6 questions</span> about the latest sports news and events.
            </motion.p>
          </div>

          {/* Game Features */}
          <motion.div 
            className="grid grid-cols-1 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div 
              className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-950/40 to-blue-950/30 rounded-lg border border-purple-500/20 backdrop-blur-sm"
              whileHover={{ scale: 1.02, borderColor: "rgba(232, 121, 249, 0.4)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-fuchsia-500/40 to-purple-600/40 rounded-lg flex items-center justify-center border border-fuchsia-500/30 glow-effect">
                <span className="text-fuchsia-300 font-bold text-sm">6</span>
              </div>
              <span className="text-foreground text-sm">Current sports questions</span>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-950/40 to-purple-950/30 rounded-lg border border-blue-500/20 backdrop-blur-sm"
              whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.4)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500/40 to-cyan-600/40 rounded-lg flex items-center justify-center border border-blue-500/30 glow-effect-blue">
                <span className="text-blue-300 font-bold text-sm">60</span>
              </div>
              <span className="text-foreground text-sm">Seconds to complete</span>
            </motion.div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            {/* Primary CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={onStartQuiz}
                className="w-full h-14 text-base font-semibold rounded-xl shadow-lg bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-400 hover:to-purple-500 text-white border-0 glow-effect relative overflow-hidden"
                size="lg"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-50" />
                <Play className="w-5 h-5 mr-2 relative z-10" />
                <span className="relative z-10">Start the Quiz</span>
              </Button>
            </motion.div>
            
            {/* Secondary CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={onCatchMeUp}
                variant="outline"
                className="w-full h-12 text-base font-medium rounded-xl border-2 border-purple-500/40 bg-purple-950/20 hover:bg-purple-950/40 text-purple-300 hover:text-purple-200 backdrop-blur-sm glow-effect-purple"
                size="lg"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Catch Me Up
              </Button>
            </motion.div>
          </motion.div>
        </div>
        </Card>
      </motion.div>
    </div>
  );
}