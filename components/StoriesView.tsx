import image_8db7ac3490a71d607da020e4a8083931c6f09100 from 'figma:asset/8db7ac3490a71d607da020e4a8083931c6f09100.png';
import image_c04f194dbe701adc530f55713c4a4da221253488 from 'figma:asset/c04f194dbe701adc530f55713c4a4da221253488.png';
import image_7a2556332a4c215c757b0440cbc85bdde0d31c56 from 'figma:asset/7a2556332a4c215c757b0440cbc85bdde0d31c56.png';
import image_3ba118b1a041ce49e914cc937ef3e668f4dc8e44 from 'figma:asset/3ba118b1a041ce49e914cc937ef3e668f4dc8e44.png';
import nuggetsImage from 'figma:asset/ba5499a9da4edc1e15c476efb03d9cb56a82bdc5.png';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Story {
  id: number;
  headline: string;
  bodyText: string;
  imageUrl: string;
  category: string;
}

interface StoriesViewProps {
  onClose: () => void;
  onStartQuiz: () => void;
}

export function StoriesView({ onClose, onStartQuiz }: StoriesViewProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [storyProgress, setStoryProgress] = useState(0);

  const stories: Story[] = [
    {
      id: 1,
      headline: "Lakers Coaching Search",
      bodyText: "The Los Angeles Lakers have completed their search for a new head coach, bringing in a former NBA player with extensive media experience. The hire represents a fresh approach for the franchise.",
      imageUrl: image_c04f194dbe701adc530f55713c4a4da221253488,
      category: "NBA"
    },
    {
      id: 2,
      headline: "LeBron's Historic Milestone",
      bodyText: "LeBron James continues to rewrite NBA history books with another incredible achievement. The Lakers superstar reached a scoring milestone that no player has ever accomplished before in league history.",
      imageUrl: image_8db7ac3490a71d607da020e4a8083931c6f09100,
      category: "NBA"
    },
    {
      id: 3,
      headline: "Ohtani Health Update",
      bodyText: "Shohei Ohtani briefly left a recent game with what appeared to be a minor physical issue. The Dodgers star was examined by trainers but the concern turned out to be minor and temporary.",
      imageUrl: image_3ba118b1a041ce49e914cc937ef3e668f4dc8e44,
      category: "MLB"
    },
    {
      id: 4,
      headline: "Nuggets Roster Move",
      bodyText: "The Denver Nuggets made a significant trade to strengthen their championship roster. The move involved exchanging talent to improve their three-point shooting and maintain their competitive edge.",
      imageUrl: nuggetsImage,
      category: "NBA"
    },
    {
      id: 5,
      headline: "NFL Rule Changes",
      bodyText: "The NFL has officially implemented new rules designed to enhance player safety while making the game more exciting. The changes focus on special teams plays and return scenarios.",
      imageUrl: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZmwlMjBmb290YmFsbCUyMGtpY2tvZmYlMjBydWxlc3xlbnwxfHx8fDE3NTQzMDg3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "NFL"
    },
    {
      id: 6,
      headline: "Cowboys Trade Rumors",
      bodyText: "A key Dallas Cowboys defensive player has become the center of trade speculation. The star defender's future with America's Team has been a hot topic of discussion around the league.",
      imageUrl: image_7a2556332a4c215c757b0440cbc85bdde0d31c56,
      category: "NFL"
    }
  ];

  const totalStories = stories.length + 1; // +1 for completion screen
  const currentStory = stories[currentStoryIndex];
  const isCompletionScreen = currentStoryIndex >= stories.length;
  const STORY_DURATION = 10000; // 10 seconds per story

  // Auto-advance stories with progress tracking
  useEffect(() => {
    if (isAutoPlaying && !isCompletionScreen) {
      // Reset progress when story changes
      setStoryProgress(0);
      
      // Progress animation
      const progressInterval = setInterval(() => {
        setStoryProgress(prev => {
          const newProgress = prev + (100 / (STORY_DURATION / 50)); // Update every 50ms
          return Math.min(newProgress, 100);
        });
      }, 50);

      // Story advance timer
      const storyTimer = setTimeout(() => {
        if (currentStoryIndex < stories.length - 1) {
          setCurrentStoryIndex(prev => prev + 1);
        } else {
          setCurrentStoryIndex(stories.length); // Go to completion screen
        }
      }, STORY_DURATION);

      return () => {
        clearInterval(progressInterval);
        clearTimeout(storyTimer);
      };
    }
  }, [currentStoryIndex, isAutoPlaying, isCompletionScreen, stories.length]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setStoryProgress(0);
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
    }
    // Resume auto-playing after manual navigation
    setTimeout(() => setIsAutoPlaying(true), 100);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setStoryProgress(0);
    if (currentStoryIndex < stories.length) {
      setCurrentStoryIndex(prev => prev + 1);
    }
    // Resume auto-playing after manual navigation
    setTimeout(() => setIsAutoPlaying(true), 100);
  };

  const handleTapLeft = (e: React.MouseEvent) => {
    e.stopPropagation();
    handlePrevious();
  };

  const handleTapRight = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleNext();
  };

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'NBA': 
        return {
          bg: 'bg-gradient-to-r from-orange-500 to-red-500',
          shadow: 'shadow-lg shadow-orange-500/25'
        };
      case 'MLB': 
        return {
          bg: 'bg-gradient-to-r from-blue-500 to-cyan-500',
          shadow: 'shadow-lg shadow-blue-500/25'
        };
      case 'NFL': 
        return {
          bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
          shadow: 'shadow-lg shadow-green-500/25'
        };
      default: 
        return {
          bg: 'bg-gradient-to-r from-purple-500 to-pink-500',
          shadow: 'shadow-lg shadow-purple-500/25'
        };
    }
  };

  if (isCompletionScreen) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 z-50 flex flex-col">
        {/* Progress Bar */}
        <div className="absolute top-6 left-6 right-6 z-20">
          <div className="flex space-x-2">
            {Array.from({ length: totalStories }, (_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${
                  i <= currentStoryIndex ? 'bg-white shadow-sm' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all duration-300 shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Completion Content */}
        <div className="flex-1 flex items-center justify-center p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center space-y-10 max-w-md"
          >
            <div className="space-y-6">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/50">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="text-4xl"
                >
                  🏆
                </motion.div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl font-black text-white leading-tight tracking-tight">
                  You're All 
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Caught Up!</span>
                </h1>
                <p className="text-white/80 text-xl leading-relaxed font-bold">
                  Great job staying informed! Now you're ready to test your knowledge with today's sports trivia challenge.
                </p>
              </div>
            </div>

            <Button
              onClick={onStartQuiz}
              className="w-full h-16 text-xl font-bold rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black shadow-2xl shadow-orange-500/30 transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              <Zap className="w-6 h-6 mr-3" />
              Start the Quiz
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const categoryStyles = getCategoryStyles(currentStory.category);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Progress Bar */}
      <div className="absolute top-6 left-6 right-6 z-20">
        <div className="flex space-x-2">
          {Array.from({ length: totalStories }, (_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full flex-1 bg-white/20 overflow-hidden backdrop-blur-sm"
            >
              {i < currentStoryIndex && (
                <div className="h-full bg-white shadow-sm" />
              )}
              {i === currentStoryIndex && (
                <motion.div
                  className="h-full bg-white shadow-sm"
                  initial={{ width: '0%' }}
                  animate={{ width: `${storyProgress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all duration-300 shadow-lg"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Story Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStoryIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative flex-1 overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={currentStory.imageUrl}
              alt={currentStory.headline}
              className="w-full h-full object-cover"
            />
            {/* Enhanced overlay with gradient for better text contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
          </div>

          {/* Tap Areas for Navigation */}
          <div className="absolute inset-0 flex z-10">
            {/* Left tap area - Previous story */}
            <div
              className="flex-1 flex items-center justify-start pl-6 cursor-pointer group select-none"
              onClick={handleTapLeft}
              style={{ width: '50%' }}
            >
              <div className="opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <ChevronLeft className="w-7 h-7 text-white" />
              </div>
            </div>
            
            {/* Right tap area - Next story */}
            <div
              className="flex-1 flex items-center justify-end pr-6 cursor-pointer group select-none"
              onClick={handleTapRight}
              style={{ width: '50%' }}
            >
              <div className="opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <ChevronRight className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          {/* Content Overlay - Redesigned layout */}
          <div className="absolute inset-0 flex flex-col justify-between p-8 pt-20 pointer-events-none">
            {/* Top Section - Category & Headline */}
            <div className="space-y-6">
              <div className={`inline-flex items-center px-4 py-2 rounded-full text-white text-sm font-bold tracking-wide uppercase ${categoryStyles.bg} ${categoryStyles.shadow}`}>
                {currentStory.category}
              </div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-2xl"
                style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
              >
                {currentStory.headline}
              </motion.h1>
            </div>

            {/* Middle/Lower Section - Body Text (Stacked over image) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-1 flex items-center justify-center px-4 py-12"
            >
              <div className="max-w-lg mx-auto">
                <p 
                  className="text-white text-2xl md:text-3xl font-black leading-tight tracking-wide text-center"
                  style={{ 
                    textShadow: '0 2px 8px rgba(0,0,0,0.8), 0 4px 16px rgba(0,0,0,0.6), 0 8px 32px rgba(0,0,0,0.4)'
                  }}
                >
                  {currentStory.bodyText}
                </p>
              </div>
            </motion.div>

            {/* Bottom spacing */}
            <div className="h-16" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Hints */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-6 text-white/70 text-sm font-medium pointer-events-none">
        <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </div>
        <div className="w-2 h-2 bg-white/50 rounded-full" />
        <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}