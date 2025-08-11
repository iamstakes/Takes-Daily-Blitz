import image_8db7ac3490a71d607da020e4a8083931c6f09100 from 'figma:asset/8db7ac3490a71d607da020e4a8083931c6f09100.png';
import image_c04f194dbe701adc530f55713c4a4da221253488 from 'figma:asset/c04f194dbe701adc530f55713c4a4da221253488.png';
import cowboysHelmetImage from 'figma:asset/7a2556332a4c215c757b0440cbc85bdde0d31c56.png';
import image_3ba118b1a041ce49e914cc937ef3e668f4dc8e44 from 'figma:asset/3ba118b1a041ce49e914cc937ef3e668f4dc8e44.png';
import nuggetsImage from 'figma:asset/ba5499a9da4edc1e15c476efb03d9cb56a82bdc5.png';
import lebronCollectibleImage from 'figma:asset/c9306e916589154f999e8dc0b7ccf45d192f1928.png';
import micahParsonsImage from 'figma:asset/8dbcb034910fff9c68520208dc9fbe9e30217b86.png';
import { useState, useEffect } from 'react';
import { Coins, Plus, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { CountdownTimer } from './components/CountdownTimer';
import { AnswerOption } from './components/AnswerOption';
import { QuestionResult } from './components/QuestionResult';
import { GameResults } from './components/GameResults';
import { IntroScreen } from './components/IntroScreen';
import { StoriesView } from './components/StoriesView';
import { BonusPrediction } from './components/BonusPrediction';
import { CollectibleClaim } from './components/CollectibleClaim';

interface Question {
  id: number;
  question: string;
  options: { letter: string; text: string }[];
  correctAnswer: string;
  points: number;
  imageUrl: string;
  backstory: string;
  tag: string;
}

interface QuestionAnswer {
  question: string;
  userAnswer: string | null;
  correctAnswer: string;
  options: { letter: string; text: string }[];
  isCorrect: boolean;
  points: number;
}

type GameState = 'intro' | 'stories' | 'playing' | 'result' | 'bonus' | 'collectible' | 'finished';

const triviaQuestions: Question[] = [
  {
    id: 1,
    question: "Following a recent coaching change, who was hired as the new head coach of the Los Angeles Lakers for the upcoming season?",
    options: [
      { letter: "A", text: "Doc Rivers" },
      { letter: "B", text: "JJ Redick" },
      { letter: "C", text: "Mike Budenholzer" },
      { letter: "D", text: "Kenny Atkinson" }
    ],
    correctAnswer: "B",
    points: 175,
    imageUrl: image_c04f194dbe701adc530f55713c4a4da221253488,
    backstory: "After months of speculation, the Los Angeles Lakers officially hired J.J. Redick as their new head coach. A former NBA player and well-known sports analyst, Redick joins the team with a strong basketball mind and is expected to lead the team into a new era.",
    tag: "LA Lakers"
  },
  {
    id: 2,
    question: "In a recent historic achievement, LeBron James became the first player in NBA history to reach what scoring milestone while with the Lakers?",
    options: [
      { letter: "A", text: "35,000 career points" },
      { letter: "B", text: "2,000 career three-pointers" },
      { letter: "C", text: "40,000 career points" },
      { letter: "D", text: "10,000 career assists" }
    ],
    correctAnswer: "C",
    points: 200,
    imageUrl: image_8db7ac3490a71d607da020e4a8083931c6f09100,
    backstory: "On March 2nd, 2024, LeBron James of the Los Angeles Lakers became the first player in NBA history to score 40,000 career points. He achieved this milestone against the Denver Nuggets.",
    tag: "LA Lakers"
  },
  {
    id: 3,
    question: "During a recent pitching appearance for the Dodgers, Shohei Ohtani left the mound with a trainer due to what issue, which was later determined to be a non-serious cramp?",
    options: [
      { letter: "A", text: "Elbow soreness" },
      { letter: "B", text: "Back stiffness" },
      { letter: "C", text: "Right hip cramping" },
      { letter: "D", text: "Shoulder inflammation" }
    ],
    correctAnswer: "C",
    points: 150,
    imageUrl: image_3ba118b1a041ce49e914cc937ef3e668f4dc8e44,
    backstory: "During a pitching start for the Los Angeles Dodgers, Shohei Ohtani left the game with a trainer. He was later diagnosed with a non-serious cramp in his throwing arm and was able to avoid an injured list stint.",
    tag: "Shohei Ohtani"
  },
  {
    id: 4,
    question: "The Denver Nuggets made a significant move to bolster their championship core by trading away which player in exchange for sharpshooter Cam Johnson?",
    options: [
      { letter: "A", text: "Nikola Jokic" },
      { letter: "B", text: "Jamal Murray" },
      { letter: "C", text: "Michael Porter Jr." },
      { letter: "D", text: "Aaron Gordon" }
    ],
    correctAnswer: "C",
    points: 125,
    imageUrl: nuggetsImage,
    backstory: "The Denver Nuggets traded Kentavious Caldwell-Pope to the Brooklyn Nets in exchange for sharpshooter Cameron Johnson, a move that bolsters their perimeter scoring while keeping their championship window open.",
    tag: "NBA"
  },
  {
    id: 5,
    question: "What major change to the game's rules was recently made permanent by the NFL, with a slight tweak, to increase the rate of returns and improve player safety?",
    options: [
      { letter: "A", text: "The use of a \"sky judge\"" },
      { letter: "B", text: "The dynamic kickoff rule" },
      { letter: "C", text: "The elimination of the quarterback sneak" },
      { letter: "D", text: "The expansion of the use of instant replay on all scoring plays" }
    ],
    correctAnswer: "B",
    points: 100,
    imageUrl: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZmwlMjBmb290YmFsbCUyMGtpY2tvZmYlMjBydWxlc3xlbnwxfHx8fDE3NTQzMDg3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    backstory: "The NFL's new kickoff rule, a revised version of the XFL's kickoff, was made permanent. The rule is intended to be safer for players and increase the number of returns, making the play more exciting and impactful.",
    tag: "NFL"
  },
  {
    id: 6,
    question: "Which NFL player has recently been the subject of trade request rumors from the Cowboys?",
    options: [
      { letter: "A", text: "Dak Prescott" },
      { letter: "B", text: "Micah Parsons" },
      { letter: "C", text: "CeeDee Lamb" },
      { letter: "D", text: "Ezekiel Elliott" }
    ],
    correctAnswer: "B",
    points: 175,
    imageUrl: cowboysHelmetImage,
    backstory: "The star linebacker for the Cowboys, Micah Parsons, has been involved in recent trade request discussions, sparking a lot of conversation and speculation around the team and his future.",
    tag: "Trending News"
  }
];

// Function to get tag styling based on tag name
const getTagStyles = (tag: string) => {
  switch (tag) {
    case "LA Lakers":
      return {
        bg: "bg-gradient-to-r from-purple-500 to-fuchsia-500",
        text: "text-white",
        shadow: "shadow-lg shadow-purple-500/25",
        glow: "glow-effect"
      };
    case "Shohei Ohtani":
      return {
        bg: "bg-gradient-to-r from-blue-500 to-cyan-400",
        text: "text-white",
        shadow: "shadow-lg shadow-blue-500/25",
        glow: "glow-effect-blue"
      };
    case "NBA":
      return {
        bg: "bg-gradient-to-r from-orange-500 to-red-500",
        text: "text-white",
        shadow: "shadow-lg shadow-orange-500/25",
        glow: "glow-effect"
      };
    case "NFL":
      return {
        bg: "bg-gradient-to-r from-green-500 to-emerald-500",
        text: "text-white",
        shadow: "shadow-lg shadow-green-500/25",
        glow: "glow-effect"
      };
    case "Trending News":
      return {
        bg: "bg-gradient-to-r from-pink-500 to-fuchsia-500",
        text: "text-white",
        shadow: "shadow-lg shadow-pink-500/25",
        glow: "glow-effect"
      };
    default:
      return {
        bg: "bg-gradient-to-r from-gray-500 to-slate-500",
        text: "text-white",
        shadow: "shadow-lg shadow-gray-500/25",
        glow: "glow-effect"
      };
  }
};

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [gameState, setGameState] = useState<GameState>('intro');
  const [totalScore, setTotalScore] = useState(1250); // Starting points
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [gameTimeLeft, setGameTimeLeft] = useState(60); // 60 seconds total for entire game
  const [isGameTimeUp, setIsGameTimeUp] = useState(false);
  const [showResult, setShowResult] = useState(false); // New state to control when to show answer results
  const [isWaitingForResult, setIsWaitingForResult] = useState(false); // New state to track waiting period
  const [pointsAnimation, setPointsAnimation] = useState(false); // State to trigger points animation
  const [lastPointsGained, setLastPointsGained] = useState(0); // Track the last points gained for animation
  const [userAnswers, setUserAnswers] = useState<QuestionAnswer[]>([]); // Track all user answers
  const [bonusPrediction, setBonusPrediction] = useState<{ option: 'cowboys' | 'trade'; team?: string } | null>(null);

  const currentQuestion = triviaQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === triviaQuestions.length - 1;

  const handleStartQuiz = () => {
    setGameState('playing');
  };

  const handleCatchMeUp = () => {
    setGameState('stories');
  };

  const handleBackToIntro = () => {
    setGameState('intro');
  };

  const handleAnswerSelect = (letter: string) => {
    if (gameState === 'playing' && !isGameTimeUp && !selectedAnswer) {
      setSelectedAnswer(letter);
      setShowResult(true); // Show result highlighting immediately
      setIsWaitingForResult(true); // Start waiting period (pauses timer)
    }
  };

  const handleSubmitAnswer = () => {
    if (gameState !== 'playing' || isGameTimeUp) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    let pointsEarned = 0;

    if (isCorrect) {
      pointsEarned = currentQuestion.points;
      setTotalScore(prev => prev + pointsEarned);
      setCorrectAnswers(prev => prev + 1);
      
      // Trigger points animation
      setLastPointsGained(pointsEarned);
      setPointsAnimation(true);
      
      // Reset animation after delay
      setTimeout(() => {
        setPointsAnimation(false);
      }, 1000);
    }

    // Record the user's answer
    const questionAnswer: QuestionAnswer = {
      question: currentQuestion.question,
      userAnswer: selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      options: currentQuestion.options,
      isCorrect: isCorrect,
      points: currentQuestion.points
    };

    setUserAnswers(prev => [...prev, questionAnswer]);

    setIsWaitingForResult(false); // End waiting period
    setGameState('result');
  };

  const handleGameTimeUp = () => {
    // If there's a selected answer when time runs out, record it
    if (selectedAnswer && gameState === 'playing') {
      const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      const questionAnswer: QuestionAnswer = {
        question: currentQuestion.question,
        userAnswer: selectedAnswer,
        correctAnswer: currentQuestion.correctAnswer,
        options: currentQuestion.options,
        isCorrect: isCorrect,
        points: currentQuestion.points
      };
      setUserAnswers(prev => [...prev, questionAnswer]);
      
      if (isCorrect) {
        setTotalScore(prev => prev + currentQuestion.points);
        setCorrectAnswers(prev => prev + 1);
      }
    }

    setIsGameTimeUp(true);
    setIsWaitingForResult(false); // End waiting period if time runs out
    setGameState('finished');
  };

  const handleTimerTick = (newTime: number) => {
    setGameTimeLeft(newTime);
  };

  const handleNextQuestion = () => {
    if (isGameTimeUp) return;
    
    if (isLastQuestion) {
      setGameState('bonus');
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false); // Reset result highlighting for next question
      setIsWaitingForResult(false); // Reset waiting state
      setGameState('playing');
    }
  };

  const handleBonusPredictionSubmit = (prediction: { option: 'cowboys' | 'trade'; team?: string }) => {
    setBonusPrediction(prediction);
    setGameState('finished');
  };

  const handleClaimCollectible = () => {
    setGameState('collectible');
  };

  const handleViewCollectibles = () => {
    // For now, just go back to intro - could be expanded to show a collection screen
    setGameState('intro');
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsWaitingForResult(false);
    setPointsAnimation(false);
    setLastPointsGained(0);
    setUserAnswers([]); // Reset user answers
    setBonusPrediction(null); // Reset bonus prediction
    setGameState('intro');
    setTotalScore(1250);
    setCorrectAnswers(0);
    setGameTimeLeft(60);
    setIsGameTimeUp(false);
  };

  // Auto-submit when answer is selected after 1 second
  useEffect(() => {
    if (selectedAnswer && gameState === 'playing' && !isGameTimeUp) {
      const timer = setTimeout(() => {
        handleSubmitAnswer();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedAnswer, gameState, isGameTimeUp]);

  // Create digital particles effect
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'digital-particle';
      particle.style.left = Math.random() * window.innerWidth + 'px';
      particle.style.animationDelay = Math.random() * 15 + 's';
      document.body.appendChild(particle);

      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 25000);
    };

    // Create particles periodically
    const particleInterval = setInterval(createParticle, 2000);

    // Create initial particles
    for (let i = 0; i < 10; i++) {
      setTimeout(createParticle, i * 300);
    }

    return () => {
      clearInterval(particleInterval);
    };
  }, []);

  // Intro Screen
  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-background dark p-4 relative overflow-hidden">
        {/* Enhanced Intro Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-r from-fuchsia-500/20 to-purple-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-l from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
          />
        </div>
        <div className="flex items-center justify-center min-h-screen py-8 relative z-10">
          <IntroScreen 
            onStartQuiz={handleStartQuiz}
            onCatchMeUp={handleCatchMeUp}
          />
        </div>
      </div>
    );
  }

  // Stories Screen
  if (gameState === 'stories') {
    return (
      <StoriesView 
        onClose={handleBackToIntro}
        onStartQuiz={handleStartQuiz}
      />
    );
  }

  // Collectible Claim Screen
  if (gameState === 'collectible') {
    return <CollectibleClaim onViewCollectibles={handleViewCollectibles} onPlayAgain={handleRestart} lebronImage={lebronCollectibleImage} />;
  }

  // Bonus Prediction Screen
  if (gameState === 'bonus') {
    return (
      <div className="min-h-screen bg-background dark p-4 relative overflow-hidden">
        {/* Dynamic Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1.1, 1, 1.1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-l from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"
          />
        </div>

        <header className="flex items-center justify-between mb-6 pt-2 relative z-10">
          <div className="flex-1" />
          <motion.h1 
            className="text-2xl font-bold text-foreground text-center glow-effect"
            animate={{
              textShadow: [
                "0 0 10px rgba(232, 121, 249, 0.5)",
                "0 0 20px rgba(232, 121, 249, 0.8)",
                "0 0 10px rgba(232, 121, 249, 0.5)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Daily Blitz
          </motion.h1>
          <div className="flex-1 flex justify-end">
            <Badge variant="secondary" className="flex items-center space-x-1 px-3 py-1 glow-effect-blue border-blue-500/30 bg-blue-950/50">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold">{totalScore.toLocaleString()}</span>
            </Badge>
          </div>
        </header>

        <div className="mx-auto max-w-md relative z-10">
          <BonusPrediction onSubmit={handleBonusPredictionSubmit} micahImage={micahParsonsImage} />
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="min-h-screen bg-background dark p-4 relative overflow-hidden">
        {/* Results Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-fuchsia-500/10 via-purple-500/5 to-blue-500/10"
          />
        </div>

        <header className="flex items-center justify-between mb-6 pt-2 relative z-10">
          <div className="flex-1" />
          <motion.h1 
            className="text-2xl font-bold text-foreground text-center glow-effect"
            animate={{
              textShadow: [
                "0 0 10px rgba(232, 121, 249, 0.5)",
                "0 0 20px rgba(232, 121, 249, 0.8)",
                "0 0 10px rgba(232, 121, 249, 0.5)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Daily Blitz
          </motion.h1>
          <div className="flex-1 flex justify-end">
            <Badge variant="secondary" className="flex items-center space-x-1 px-3 py-1 glow-effect-blue border-blue-500/30 bg-blue-950/50">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold">{totalScore.toLocaleString()}</span>
            </Badge>
          </div>
        </header>

        <div className="mx-auto max-w-md relative z-10">
          <GameResults
            totalScore={totalScore}
            correctAnswers={correctAnswers}
            totalQuestions={triviaQuestions.length}
            userAnswers={userAnswers}
            onRestart={handleRestart}
            onClaimCollectible={handleClaimCollectible}
          />
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const pointsEarned = isCorrect ? currentQuestion.points : 0;
    
    return (
      <div className="min-h-screen bg-background dark p-4 relative overflow-hidden">
        {/* Result Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/3 left-1/3 w-48 h-48 bg-gradient-to-r from-purple-500/15 to-fuchsia-500/15 rounded-full blur-2xl"
          />
        </div>

        <header className="flex items-center justify-between mb-6 pt-2 relative z-10">
          <div className="flex-1" />
          <motion.h1 
            className="text-2xl font-bold text-foreground text-center glow-effect"
            animate={{
              textShadow: [
                "0 0 10px rgba(232, 121, 249, 0.5)",
                "0 0 20px rgba(232, 121, 249, 0.8)",
                "0 0 10px rgba(232, 121, 249, 0.5)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Daily Blitz
          </motion.h1>
          <div className="flex-1 flex justify-end relative">
            <motion.div
              animate={pointsAnimation ? {
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Badge 
                variant="secondary" 
                className={`flex items-center space-x-1 px-3 py-1 relative transition-all duration-300 glow-effect-blue border-blue-500/30 bg-blue-950/50 ${
                  pointsAnimation ? 'border-green-500/50 shadow-lg shadow-green-500/25' : ''
                }`}
              >
                <Coins className={`w-4 h-4 transition-colors duration-300 ${
                  pointsAnimation ? 'text-green-400' : 'text-yellow-400'
                }`} />
                <span className="font-semibold">{totalScore.toLocaleString()}</span>
              </Badge>
            </motion.div>
            
            {/* Floating points animation */}
            <AnimatePresence>
              {pointsAnimation && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -30, scale: 1 }}
                  exit={{ opacity: 0, y: -50, scale: 0.8 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute -top-8 right-0 pointer-events-none"
                >
                  <div className="flex items-center space-x-1 px-2 py-1 bg-green-500 text-white rounded-full shadow-lg text-sm font-bold glow-effect">
                    <Plus className="w-3 h-3" />
                    <span>{lastPointsGained}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="mx-auto max-w-md relative z-10">
          <div className="mb-6">
            <CountdownTimer 
              initialTime={60}
              currentTime={gameTimeLeft}
              onTimeUp={handleGameTimeUp}
              onTick={handleTimerTick}
              isPaused={true}
            />
          </div>
          <QuestionResult
            isCorrect={isCorrect}
            isTimeUp={false}
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            pointsEarned={pointsEarned}
            onNext={handleNextQuestion}
            isLastQuestion={isLastQuestion}
          />
        </div>
      </div>
    );
  }

  const isUserCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const tagStyles = getTagStyles(currentQuestion.tag);

  return (
    <div className="min-h-screen bg-background dark p-4 relative overflow-hidden">
      {/* Enhanced Game Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-l from-fuchsia-500/15 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-blue-500/15 to-cyan-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="flex items-center justify-between mb-6 pt-2 relative z-10">
        <div className="flex-1" />
        <motion.h1 
          className="text-2xl font-bold text-foreground text-center glow-effect"
          animate={{
            textShadow: [
              "0 0 10px rgba(232, 121, 249, 0.5)",
              "0 0 20px rgba(232, 121, 249, 0.8)",
              "0 0 10px rgba(232, 121, 249, 0.5)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Daily Blitz
        </motion.h1>
        <div className="flex-1 flex justify-end relative">
          <motion.div
            animate={pointsAnimation ? {
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Badge 
              variant="secondary" 
              className={`flex items-center space-x-1 px-3 py-1 relative transition-all duration-300 glow-effect-blue border-blue-500/30 bg-blue-950/50 ${
                pointsAnimation ? 'border-green-500/50 shadow-lg shadow-green-500/25' : ''
              }`}
            >
              <Coins className={`w-4 h-4 transition-colors duration-300 ${
                pointsAnimation ? 'text-green-400' : 'text-yellow-400'
              }`} />
              <span className="font-semibold">{totalScore.toLocaleString()}</span>
            </Badge>
          </motion.div>
          
          {/* Floating points animation */}
          <AnimatePresence>
            {pointsAnimation && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -30, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.8 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute -top-8 right-0 pointer-events-none"
              >
                <div className="flex items-center space-x-1 px-2 py-1 bg-green-500 text-white rounded-full shadow-lg text-sm font-bold glow-effect">
                  <Plus className="w-3 h-3" />
                  <span>{lastPointsGained}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content Card */}
      <Card className="mx-auto max-w-md bg-card/80 border-border/50 backdrop-blur-sm relative z-10 glow-effect-purple">
        {/* Card glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 rounded-lg pointer-events-none" />
        
        <div className="p-6 space-y-6 relative z-10">
          {/* Question Progress */}
          <div className="text-center">
            <p className="text-muted-foreground">
              Question {currentQuestionIndex + 1} of {triviaQuestions.length}
            </p>
          </div>

          {/* Themed Image with enhanced glow */}
          <div className="w-full relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 rounded-lg blur-xl" />
            <ImageWithFallback
              src={currentQuestion.imageUrl}
              alt="Sports themed image"
              className="w-full h-48 object-cover rounded-lg relative z-10 border border-purple-500/30"
            />
          </div>

          {/* Personalized Interest Tag with enhanced effects */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <div className={`inline-flex items-center px-4 py-2 rounded-full ${tagStyles.bg} ${tagStyles.text} ${tagStyles.shadow} ${tagStyles.glow} font-bold text-sm tracking-wide border-0 relative`}>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full" />
              <Star className="w-4 h-4 mr-2 relative z-10" />
              <span className="relative z-10">{currentQuestion.tag}</span>
            </div>
          </motion.div>

          {/* Countdown Timer */}
          <CountdownTimer 
            initialTime={60}
            currentTime={gameTimeLeft}
            onTimeUp={handleGameTimeUp}
            onTick={handleTimerTick}
            isPaused={isWaitingForResult} // Pause timer during waiting period
          />

          {/* Trivia Question */}
          <div className="text-center space-y-4">
            <h2 className="text-lg font-bold text-foreground leading-tight">
              {currentQuestion.question}
            </h2>
            <Badge variant="outline" className="text-sm border-purple-500/30 bg-purple-950/30 text-purple-300 glow-effect-purple">
              {currentQuestion.points} points
            </Badge>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <AnswerOption
                key={option.letter}
                letter={option.letter}
                text={option.text}
                onClick={() => handleAnswerSelect(option.letter)}
                isSelected={selectedAnswer === option.letter}
                showResult={showResult}
                isCorrect={option.letter === currentQuestion.correctAnswer}
                isUserCorrect={isUserCorrect}
              />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}