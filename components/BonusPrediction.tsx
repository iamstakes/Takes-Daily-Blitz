import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';

const nflTeams = [
  'Arizona Cardinals', 'Atlanta Falcons', 'Baltimore Ravens', 'Buffalo Bills',
  'Carolina Panthers', 'Chicago Bears', 'Cincinnati Bengals', 'Cleveland Browns',
  'Denver Broncos', 'Detroit Lions', 'Green Bay Packers', 'Houston Texans',
  'Indianapolis Colts', 'Jacksonville Jaguars', 'Kansas City Chiefs', 'Las Vegas Raiders',
  'Los Angeles Chargers', 'Los Angeles Rams', 'Miami Dolphins', 'Minnesota Vikings',
  'New England Patriots', 'New Orleans Saints', 'New York Giants', 'New York Jets',
  'Philadelphia Eagles', 'Pittsburgh Steelers', 'San Francisco 49ers', 'Seattle Seahawks',
  'Tampa Bay Buccaneers', 'Tennessee Titans', 'Washington Commanders'
];

interface BonusPredictionProps {
  onSubmit: (prediction: { option: 'cowboys' | 'trade'; team?: string }) => void;
  micahImage: string;
}

export function BonusPrediction({ onSubmit, micahImage }: BonusPredictionProps) {
  const [selectedOption, setSelectedOption] = useState<'cowboys' | 'trade' | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<string>('');

  const handleOptionSelect = (option: 'cowboys' | 'trade') => {
    setSelectedOption(option);
    if (option === 'cowboys') {
      setSelectedTeam(''); // Clear team selection if Cowboys is selected
    }
  };

  const handleSubmit = () => {
    if (selectedOption === 'cowboys') {
      onSubmit({ option: 'cowboys' });
    } else if (selectedOption === 'trade' && selectedTeam) {
      onSubmit({ option: 'trade', team: selectedTeam });
    }
  };

  const isSubmitEnabled = selectedOption === 'cowboys' || (selectedOption === 'trade' && selectedTeam);

  return (
    <div className="space-y-8">
      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-4xl font-black text-foreground mb-4">
          Bonus Prediction
        </h1>
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm tracking-wide shadow-lg">
          <span>+50 bonus points if correct!</span>
        </div>
      </motion.div>

      {/* Player Image - Micah Parsons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center"
      >
        <div className="relative">
          <ImageWithFallback
            src={micahImage}
            alt="Micah Parsons - Dallas Cowboys #11"
            className="w-48 h-48 object-cover rounded-2xl shadow-2xl border-4 border-muted/50"
          />
          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
            #11
          </div>
        </div>
      </motion.div>

      {/* Prediction Question */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center"
      >
        <h2 className="text-xl font-bold text-foreground leading-tight px-4">
          Where do you think Micah Parsons will be playing this season?
        </h2>
      </motion.div>

      {/* Prediction Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="space-y-4"
      >
        {/* Dallas Cowboys Option */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className={`
              p-6 cursor-pointer transition-all duration-300 border-2
              ${selectedOption === 'cowboys' 
                ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/25' 
                : 'border-muted hover:border-foreground/20 hover:bg-muted/50'
              }
            `}
            onClick={() => handleOptionSelect('cowboys')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                  ${selectedOption === 'cowboys' 
                    ? 'border-blue-500 bg-blue-500' 
                    : 'border-muted-foreground'
                  }
                `}>
                  {selectedOption === 'cowboys' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Dallas Cowboys</h3>
                  <p className="text-sm text-muted-foreground">He stays with his current team</p>
                </div>
              </div>
              <div className="text-2xl">🏈</div>
            </div>
          </Card>
        </motion.div>

        {/* Trade Option */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className={`
              cursor-pointer transition-all duration-300 border-2
              ${selectedOption === 'trade' 
                ? 'border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/25' 
                : 'border-muted hover:border-foreground/20 hover:bg-muted/50'
              }
            `}
            onClick={() => handleOptionSelect('trade')}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${selectedOption === 'trade' 
                      ? 'border-orange-500 bg-orange-500' 
                      : 'border-muted-foreground'
                    }
                  `}>
                    {selectedOption === 'trade' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">He will be traded to...</h3>
                    <p className="text-sm text-muted-foreground">Select the team below</p>
                  </div>
                </div>
                <div className="text-2xl">📈</div>
              </div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {selectedOption === 'trade' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-muted">
                      <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                        <SelectTrigger className="w-full bg-background border-muted focus:border-orange-500 rounded-xl px-4 py-3">
                          <SelectValue placeholder="Select a team" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {nflTeams.map((team) => (
                            <SelectItem key={team} value={team} className="cursor-pointer">
                              {team}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Button
          onClick={handleSubmit}
          disabled={!isSubmitEnabled}
          className={`
            w-full h-16 text-xl font-black rounded-2xl transition-all duration-300 shadow-2xl
            ${isSubmitEnabled 
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 hover:scale-105 text-white border-0' 
              : 'bg-muted text-muted-foreground cursor-not-allowed'
            }
          `}
          size="lg"
        >
          Submit Prediction
        </Button>
      </motion.div>

      {/* Helper Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="text-center"
      >
        <p className="text-xs text-muted-foreground">
          Make your prediction to earn bonus points! Results will be revealed at the end of the season.
        </p>
      </motion.div>
    </div>
  );
}