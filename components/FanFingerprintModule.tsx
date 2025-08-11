import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Check } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';

const predefinedSuggestions = [
  { id: 1, name: 'LA Dodgers', color: 'from-blue-600 to-blue-500' },
  { id: 2, name: 'WNBA', color: 'from-orange-500 to-red-500' },
  { id: 3, name: 'Soccer', color: 'from-green-500 to-emerald-500' },
  { id: 4, name: 'NASCAR', color: 'from-red-500 to-orange-500' }
];

export function FanFingerprintModule() {
  const [selectedSuggestions, setSelectedSuggestions] = useState<number[]>([]);
  const [customTopic, setCustomTopic] = useState('');
  const [addedTopics, setAddedTopics] = useState<string[]>([]);

  const handleSuggestionToggle = (id: number) => {
    setSelectedSuggestions(prev => 
      prev.includes(id) 
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id]
    );
  };

  const handleAddCustomTopic = () => {
    if (customTopic.trim() && !addedTopics.includes(customTopic.trim())) {
      setAddedTopics(prev => [...prev, customTopic.trim()]);
      setCustomTopic('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddCustomTopic();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.6 }}
    >
      <div className="p-1 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500">
        <Card className="p-6 bg-muted/30 backdrop-blur-sm border-0">
        <div className="space-y-6">
          {/* Headline */}
          <div className="text-center">
            <h3 className="text-2xl font-black text-foreground mb-2">
              Any topics we missed?
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              You can add more teams, sports or athletes into your Fan Fingerprint to make tomorrow's Blitz even more personalised
            </p>
          </div>

          {/* Predefined Suggestions */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">
              Popular Topics
            </h4>
            <div className="flex flex-wrap gap-3">
              {predefinedSuggestions.map((suggestion) => {
                const isSelected = selectedSuggestions.includes(suggestion.id);
                return (
                  <motion.button
                    key={suggestion.id}
                    onClick={() => handleSuggestionToggle(suggestion.id)}
                    className={`
                      relative inline-flex items-center px-4 py-2 rounded-full 
                      transition-all duration-300 font-bold text-sm
                      ${isSelected 
                        ? `bg-gradient-to-r ${suggestion.color} text-white shadow-lg scale-105` 
                        : 'bg-background border-2 border-muted text-muted-foreground hover:border-foreground/20 hover:text-foreground'
                      }
                    `}
                    whileHover={{ scale: isSelected ? 1.05 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="mr-2"
                      >
                        <Check className="w-4 h-4" />
                      </motion.div>
                    )}
                    <span>{suggestion.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Custom Topic Input */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">
              Add Your Own
            </h4>
            <div className="flex gap-3">
              <Input
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type to add new topics..."
                className="flex-1 bg-background border-muted focus:border-foreground/30 rounded-xl px-4 py-3"
              />
              <Button
                onClick={handleAddCustomTopic}
                disabled={!customTopic.trim()}
                className="px-4 py-3 bg-black hover:bg-gray-800 text-white rounded-xl font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Added Custom Topics */}
          {addedTopics.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wide">
                Your Topics
              </h4>
              <div className="flex flex-wrap gap-2">
                {addedTopics.map((topic, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-medium text-sm shadow-lg"
                  >
                    <Check className="w-3 h-3 mr-1" />
                    {topic}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Action Hint */}
          {(selectedSuggestions.length > 0 || addedTopics.length > 0) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-center"
            >
              <p className="text-xs text-muted-foreground">
                ✨ Your selections will be saved to your Fan Fingerprint
              </p>
            </motion.div>
          )}
        </div>
      </Card>
      </div>
    </motion.div>
  );
}