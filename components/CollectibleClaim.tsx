import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Trophy, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Union from '../imports/Union';

interface CollectibleClaimProps {
  onViewCollectibles: () => void;
  onPlayAgain: () => void;
  lebronImage: string;
}

export function CollectibleClaim({ onViewCollectibles, onPlayAgain, lebronImage }: CollectibleClaimProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  const handlePackTap = () => {
    setIsRevealed(true);
  };

  return (
    <div className="min-h-screen bg-background dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-32 -left-32 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-32 -right-32 w-64 h-64 bg-gradient-to-l from-yellow-500/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <AnimatePresence mode="wait">
        {!isRevealed ? (
          // Initial State - Card Pack
          <motion.div
            key="pack"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, rotateY: 90 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center space-y-8 max-w-sm w-full"
          >
            {/* Card Pack */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePackTap}
              className="relative cursor-pointer group"
            >
              {/* Pack Shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-yellow-500/30 rounded-2xl blur-xl transform rotate-6" />
              
              {/* Main Pack */}
              <div className="relative w-48 h-72 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 rounded-2xl border-2 border-gradient-to-r from-purple-400 to-yellow-400 overflow-hidden">
                {/* Holographic Effect */}
                <motion.div
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-yellow-500/20 bg-[length:200%_200%]"
                />
                
                {/* Pack Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center">
                  {/* Logo Area */}
                  <div className="mb-6">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-16 h-16 bg-gradient-to-br from-purple-500 to-yellow-500 rounded-full flex items-center justify-center mb-4"
                    >
                      <Trophy className="w-8 h-8 text-white" />
                    </motion.div>
                    <h2 className="text-xl font-black text-white tracking-wide">
                      TAKES
                    </h2>
                    <h3 className="text-lg font-bold text-yellow-400 tracking-wider">
                      COLLECTIBLES
                    </h3>
                  </div>

                  {/* Premium Badge */}
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold tracking-wide mb-4">
                    PREMIUM PACK
                  </div>

                  {/* Sparkle Effects */}
                  <div className="absolute top-4 right-4">
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <motion.div
                      animate={{
                        scale: [1.5, 1, 1.5],
                        rotate: [360, 180, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Star className="w-3 h-3 text-purple-400" />
                    </motion.div>
                  </div>
                </div>

                {/* Tap Indicator */}
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full"
                />
              </div>
            </motion.div>

            {/* Instruction Text */}
            <motion.div
              animate={{
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-center"
            >
              <p className="text-lg font-bold text-foreground mb-2">
                Tap to reveal your collectible!
              </p>
              <p className="text-sm text-muted-foreground">
                You've earned a premium card for your performance
              </p>
            </motion.div>
          </motion.div>
        ) : (
          // Final State - LeBron James Card
          <motion.div
            key="card"
            initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center space-y-8 max-w-md w-full"
          >
            {/* Card Reveal Animation */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Card Shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/50 to-yellow-500/50 rounded-2xl blur-2xl transform rotate-3 scale-110" />
              
              {/* Premium LeBron James Collectible Card */}
              <div className="relative w-80 h-[32rem] overflow-hidden">
                {/* Angular Frame Border */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-yellow-500 to-purple-800 rounded-2xl p-1">
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 rounded-xl overflow-hidden relative">
                    
                    {/* Premium Foil Background Animation */}
                    <motion.div
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-purple-500/10 via-transparent to-yellow-600/20 bg-[length:400%_400%]"
                    />

                    {/* Takes Logo - Top Left */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="absolute top-4 left-4 z-20"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-black text-xs font-black">T</span>
                      </div>
                    </motion.div>

                    {/* Rarity Badge - Top Right */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="absolute top-4 right-4 z-20"
                    >
                      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-black tracking-wider shadow-lg border-2 border-white/20">
                        LEGENDARY
                      </div>
                    </motion.div>

                    {/* Main Player Image Section */}
                    <div className="relative h-[22rem] overflow-hidden">
                      {/* Dynamic Action Photo */}
                      <ImageWithFallback
                        src={lebronImage}
                        alt="LeBron James Lakers Action Shot"
                        className="w-full h-full object-cover object-center"
                      />
                      
                      {/* Dynamic Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-transparent to-yellow-500/20" />
                      
                      {/* Angular Geometric Elements */}
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute top-8 right-8 w-16 h-16 border-2 border-yellow-400/60 transform rotate-45 bg-gradient-to-br from-yellow-400/20 to-purple-500/20"
                      />
                      
                      <motion.div
                        animate={{
                          rotate: [360, 0],
                        }}
                        transition={{
                          duration: 15,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute bottom-40 left-6 w-10 h-10 border-2 border-purple-400/60 transform rotate-12 bg-gradient-to-br from-purple-400/20 to-yellow-400/20"
                      />

                      {/* Lakers Logo Placeholder */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="absolute bottom-6 right-6 w-12 h-12 bg-gradient-to-br from-purple-600 to-yellow-500 rounded-full flex items-center justify-center shadow-xl border-2 border-white/30"
                      >
                        <span className="text-white text-lg font-black">LAL</span>
                      </motion.div>
                    </div>

                    {/* Premium Card Information Panel */}
                    <div className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-5 space-y-4">
                      {/* Glossy Foil Effect Overlay */}
                      <motion.div
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-transparent to-purple-400/10 bg-[length:200%_200%]"
                      />

                      {/* Player Name - Premium Typography */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="relative z-10 text-center"
                      >
                        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 tracking-wider drop-shadow-lg">
                          LEBRON JAMES
                        </h1>
                        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent mt-1" />
                      </motion.div>

                      {/* Stats and Position Layout */}
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="relative z-10 flex items-center justify-between"
                      >
                        {/* Overall Rating */}
                        <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black px-4 py-2 rounded-lg shadow-lg border border-white/20">
                          <div className="text-center">
                            <div className="text-3xl font-black leading-none">99</div>
                            <div className="text-xs font-bold tracking-wider">OVR</div>
                          </div>
                        </div>

                        {/* Position Badge */}
                        <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white px-4 py-2 rounded-lg shadow-lg border border-white/20">
                          <div className="text-center">
                            <div className="text-lg font-black">SF</div>
                            <div className="text-xs font-bold tracking-wider">POS</div>
                          </div>
                        </div>

                        {/* Series Badge with Union Logo */}
                        <div className="bg-gradient-to-br from-slate-600 to-slate-800 text-white px-3 py-2 rounded-lg shadow-lg border border-purple-400/50">
                          <div className="flex flex-col items-center">
                            <div className="w-6 h-6 mb-1">
                              <Union />
                            </div>
                            <div className="text-xs font-bold tracking-wider">SERIES</div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Team Name */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.0 }}
                        className="relative z-10 text-center"
                      >
                        <p className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600 tracking-wider">
                          LOS ANGELES LAKERS
                        </p>
                      </motion.div>

                      {/* Premium Foil Accent */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.2, delay: 1.2 }}
                        className="relative z-10 h-1 bg-gradient-to-r from-purple-500 via-yellow-400 via-purple-500 to-yellow-500 rounded-full shadow-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* Premium Card Glow Effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.02, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-yellow-500/20 rounded-2xl blur-xl -z-10"
                />
              </div>
            </motion.div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-center space-y-2"
            >
              <h2 className="text-xl font-black text-foreground">
                Collectible Unlocked! 🎉
              </h2>
              <p className="text-sm text-muted-foreground">
                Legendary LeBron James card added to your collection
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: isRevealed ? 1.5 : 0.8 
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-md px-4"
      >
        {isRevealed ? (
          <div className="space-y-3">
            <Button
              onClick={onViewCollectibles}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white rounded-xl font-bold text-lg shadow-xl border-2 border-purple-400/50 transition-all duration-300"
            >
              View Collection
            </Button>
            <Button
              onClick={onPlayAgain}
              variant="outline"
              className="w-full py-4 border-2 border-muted-foreground/30 hover:border-foreground/50 text-foreground hover:bg-muted/50 rounded-xl font-bold text-lg transition-all duration-300"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Play Again
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => setIsRevealed(true)}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white rounded-xl font-bold text-lg shadow-xl border-2 border-purple-400/50 transition-all duration-300"
          >
            Continue
          </Button>
        )}
      </motion.div>
    </div>
  );
}