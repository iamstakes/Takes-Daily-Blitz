import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface HeadlinesProps {
  onBack: () => void;
  onStartQuiz: () => void;
}

export function Headlines({ onBack, onStartQuiz }: HeadlinesProps) {
  const headlines = [
    {
      id: 1,
      title: "Lakers Hire JJ Redick as Head Coach",
      summary: "Former NBA player and analyst JJ Redick officially joins the Lakers coaching staff.",
      category: "NBA",
      time: "2 hours ago"
    },
    {
      id: 2,
      title: "LeBron James Reaches 40,000 Career Points",
      summary: "The Lakers superstar becomes the first player in NBA history to reach this milestone.",
      category: "NBA",
      time: "6 hours ago"
    },
    {
      id: 3,
      title: "Shohei Ohtani's Pitching Update",
      summary: "Dodgers star leaves game with hip cramping but avoids serious injury.",
      category: "MLB",
      time: "1 day ago"
    },
    {
      id: 4,
      title: "Nuggets Trade for Cam Johnson",
      summary: "Denver acquires sharpshooter in exchange for Michael Porter Jr.",
      category: "NBA",
      time: "3 days ago"
    },
    {
      id: 5,
      title: "NFL's New Kickoff Rule Made Permanent",
      summary: "Dynamic kickoff rule designed to increase returns and improve safety.",
      category: "NFL",
      time: "1 week ago"
    },
    {
      id: 6,
      title: "Micah Parsons Trade Rumors",
      summary: "Cowboys linebacker reportedly involved in trade discussions.",
      category: "NFL",
      time: "2 days ago"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'NBA': return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      case 'MLB': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'NFL': return 'bg-green-500/20 text-green-500 border-green-500/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="w-10 h-10 p-0 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-foreground">Today's Headlines</h2>
          <p className="text-muted-foreground text-sm">Get caught up on recent sports news</p>
        </div>
      </div>

      {/* Headlines List */}
      <div className="space-y-4">
        {headlines.map((headline) => (
          <Card key={headline.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-2">
                  <Badge className={`text-xs ${getCategoryColor(headline.category)}`}>
                    {headline.category}
                  </Badge>
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">{headline.time}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground leading-tight">
                  {headline.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {headline.summary}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Ready to Start Button */}
      <Card className="p-6 text-center bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-foreground">Ready to Test Your Knowledge?</h3>
            <p className="text-muted-foreground text-sm">
              Now that you're caught up, see how much you remember!
            </p>
          </div>
          <Button 
            onClick={onStartQuiz}
            className="w-full h-12 text-base font-semibold rounded-xl"
            size="lg"
          >
            Start the Quiz
          </Button>
        </div>
      </Card>
    </div>
  );
}