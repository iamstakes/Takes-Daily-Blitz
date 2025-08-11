import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Progress } from './ui/progress';

interface CountdownTimerProps {
  initialTime: number;
  currentTime: number;
  onTimeUp?: () => void;
  onTick?: (newTime: number) => void;
  isPaused?: boolean;
}

export function CountdownTimer({ 
  initialTime, 
  currentTime, 
  onTimeUp, 
  onTick, 
  isPaused = false 
}: CountdownTimerProps) {

  useEffect(() => {
    if (currentTime <= 0) {
      onTimeUp?.();
      return;
    }

    // Don't start the timer if it's paused
    if (isPaused) {
      return;
    }

    const timer = setInterval(() => {
      const newTime = currentTime - 1;
      onTick?.(newTime);
    }, 1000);

    return () => clearInterval(timer);
  }, [currentTime, onTimeUp, onTick, isPaused]);

  const progressValue = (currentTime / initialTime) * 100;
  const isLowTime = currentTime <= 10;

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          Game time remaining {isPaused && <span className="text-yellow-400 glow-effect">(Paused)</span>}
        </span>
        <motion.span 
          className={`text-lg font-bold ${isLowTime ? 'text-red-400' : 'text-fuchsia-400'} glow-effect`}
          animate={isLowTime ? {
            scale: [1, 1.1, 1],
            textShadow: [
              "0 0 10px rgba(239, 68, 68, 0.8)",
              "0 0 20px rgba(239, 68, 68, 1)",
              "0 0 10px rgba(239, 68, 68, 0.8)"
            ]
          } : {
            textShadow: [
              "0 0 10px rgba(232, 121, 249, 0.5)",
              "0 0 15px rgba(232, 121, 249, 0.8)",
              "0 0 10px rgba(232, 121, 249, 0.5)"
            ]
          }}
          transition={{
            duration: isLowTime ? 0.5 : 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {currentTime}s
        </motion.span>
      </div>
      
      {/* Enhanced Futuristic Progress Bar */}
      <div className="relative">
        {/* Background glow */}
        <div className={`absolute inset-0 rounded-full blur-sm ${isLowTime ? 'bg-red-500/30' : 'bg-fuchsia-500/30'}`} />
        
        {/* Main progress container */}
        <div className="relative bg-gradient-to-r from-purple-950/50 to-blue-950/50 rounded-full h-3 border border-purple-500/30 overflow-hidden">
          {/* Progress bar with gradient and glow */}
          <motion.div
            className={`h-full rounded-full ${
              isLowTime 
                ? 'bg-gradient-to-r from-red-500 to-red-600' 
                : 'bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500'
            } shadow-lg relative overflow-hidden`}
            style={{ width: `${progressValue}%` }}
            animate={isLowTime ? {
              boxShadow: [
                "0 0 10px rgba(239, 68, 68, 0.8)",
                "0 0 20px rgba(239, 68, 68, 1)",
                "0 0 10px rgba(239, 68, 68, 0.8)"
              ]
            } : {
              boxShadow: [
                "0 0 10px rgba(232, 121, 249, 0.6)",
                "0 0 15px rgba(232, 121, 249, 0.9)",
                "0 0 10px rgba(232, 121, 249, 0.6)"
              ]
            }}
            transition={{
              duration: isLowTime ? 0.5 : 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Animated shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                x: ["-100%", "100%"]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}