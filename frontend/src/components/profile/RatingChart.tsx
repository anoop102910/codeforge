import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp } from "lucide-react";

interface RatingChartProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export const RatingChart = ({ timeRange, onTimeRangeChange }: RatingChartProps) => {
  // Generate mock rating data
  const generateRatingData = () => {
    const data = [];
    const baseRating = 1400;
    let currentRating = baseRating;
    
    for (let i = 0; i < 20; i++) {
      const change = (Math.random() - 0.5) * 200;
      currentRating = Math.max(1200, Math.min(2000, currentRating + change));
      
      const date = new Date();
      date.setMonth(date.getMonth() - (19 - i));
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        rating: Math.round(currentRating),
        contest: `Contest ${i + 1}`,
        change: i === 0 ? 0 : Math.round(change)
      });
    }
    
    return data;
  };

  const ratingData = generateRatingData();
  const currentRating = ratingData[ratingData.length - 1]?.rating || 1847;
  const ratingChange = ratingData[ratingData.length - 1]?.change || 0;

  const timeRanges = [
    { value: "3m", label: "3M" },
    { value: "6m", label: "6M" },
    { value: "1y", label: "1Y" },
    { value: "all", label: "All" }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Contest Rating
            </CardTitle>
            <CardDescription>Your rating progression over time</CardDescription>
          </div>
          <div className="flex gap-1">
            {timeRanges.map((range) => (
              <Button
                key={range.value}
                variant={timeRange === range.value ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onTimeRangeChange(range.value)}
              >
                {range.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Current Rating Display */}
          <div className="flex items-center gap-4">
            <div>
              <div className="text-2xl font-display">{currentRating}</div>
              <div className="text-sm text-muted-foreground">Current Rating</div>
            </div>
            <div className={`flex items-center gap-1 text-sm ${ratingChange >= 0 ? 'text-success' : 'text-destructive'}`}>
              <span>{ratingChange >= 0 ? '+' : ''}{ratingChange}</span>
              <span className="text-muted-foreground">last contest</span>
            </div>
          </div>

          {/* Rating Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ratingData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                <defs>
                  <linearGradient id="ratingGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="date" 
                  fontSize={10}
                  className="text-muted-foreground"
                />
                <YAxis 
                  fontSize={10}
                  className="text-muted-foreground"
                  domain={['dataMin - 50', 'dataMax + 50']}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-medium">{data.contest}</p>
                          <p className="text-sm text-muted-foreground">{label}</p>
                          <p className="text-sm">Rating: <span className="font-medium">{data.rating}</span></p>
                          <p className={`text-sm ${data.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                            Change: {data.change >= 0 ? '+' : ''}{data.change}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="rating"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#ratingGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};