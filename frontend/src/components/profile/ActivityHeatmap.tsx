import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export const ActivityHeatmap = () => {
  // Generate mock data for the last 12 months
  const generateActivityData = () => {
    const data = [];
    const today = new Date();
    const startDate = new Date(today.getFullYear(), today.getMonth() - 11, 1);
    
    for (let date = new Date(startDate); date <= today; date.setDate(date.getDate() + 1)) {
      const activity = Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : 0;
      data.push({
        date: new Date(date).toISOString().split('T')[0],
        count: activity,
        problems: activity > 0 ? Array.from({ length: activity }, (_, i) => `Problem ${i + 1}`) : []
      });
    }
    return data;
  };

  const activityData = generateActivityData();

  const getIntensityClass = (count: number) => {
    if (count === 0) return "bg-muted hover:bg-muted/80";
    if (count === 1) return "bg-primary/20 hover:bg-primary/30";
    if (count === 2) return "bg-primary/40 hover:bg-primary/50";
    if (count === 3) return "bg-primary/60 hover:bg-primary/70";
    return "bg-primary hover:bg-primary/90";
  };

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const getMonthsForYear = () => {
    const result = [];
    const today = new Date();
    for (let i = 11; i >= 0; i--) {
      const month = new Date(today.getFullYear(), today.getMonth() - i, 1);
      result.push(months[month.getMonth()]);
    }
    return result;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Activity Heatmap
        </CardTitle>
        <CardDescription>Your coding activity over the past year</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Month labels */}
          <div className="grid grid-cols-12 gap-1 text-xs text-muted-foreground">
            {getMonthsForYear().map((month, idx) => (
              <div key={idx} className="text-center">{month}</div>
            ))}
          </div>
          
          {/* Heatmap grid */}
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 12 }, (_, monthIdx) => {
              const monthData = activityData.filter((_, idx) => 
                Math.floor(idx / 30) === monthIdx
              ).slice(0, 30);
              
              return (
                <div key={monthIdx} className="grid grid-cols-6 gap-0.5">
                  {monthData.map((day, dayIdx) => (
                    <div
                      key={dayIdx}
                      className={`h-3 w-3 rounded-sm transition-colors cursor-pointer ${getIntensityClass(day.count)}`}
                      title={`${day.date}: ${day.count} problems solved${day.problems.length > 0 ? '\n' + day.problems.join(', ') : ''}`}
                    />
                  ))}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`h-3 w-3 rounded-sm ${getIntensityClass(level)}`}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};