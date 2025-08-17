import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Target, Zap, Award, Calendar, Code, TrendingUp } from "lucide-react";

export const Achievements = () => {
  const achievements = [
    {
      id: "first-solve",
      title: "First Steps",
      description: "Solved your first problem",
      icon: Target,
      unlocked: true,
      unlockedAt: "March 15, 2023",
      rarity: "common"
    },
    {
      id: "century",
      title: "Century Club",
      description: "Solved 100 problems",
      icon: Code,
      unlocked: true,
      unlockedAt: "July 22, 2023",
      rarity: "uncommon"
    },
    {
      id: "streak-7",
      title: "Week Warrior",
      description: "Maintained a 7-day solving streak",
      icon: Calendar,
      unlocked: true,
      unlockedAt: "June 10, 2023",
      rarity: "uncommon"
    },
    {
      id: "streak-30",
      title: "Month Master",
      description: "Maintained a 30-day solving streak",
      icon: Zap,
      unlocked: true,
      unlockedAt: "October 5, 2023",
      rarity: "rare"
    },
    {
      id: "contest-first",
      title: "Contest Debut",
      description: "Participated in your first contest",
      icon: Trophy,
      unlocked: true,
      unlockedAt: "April 8, 2023",
      rarity: "common"
    },
    {
      id: "rating-expert",
      title: "Expert Coder",
      description: "Reached Expert rating (1600+)",
      icon: Star,
      unlocked: true,
      unlockedAt: "September 18, 2023",
      rarity: "rare"
    },
    {
      id: "hard-solver",
      title: "Hard Problem Solver",
      description: "Solved 50 hard problems",
      icon: Award,
      unlocked: false,
      progress: 44,
      total: 50,
      rarity: "epic"
    },
    {
      id: "rating-master",
      title: "Master Coder",
      description: "Reach Master rating (2100+)",
      icon: TrendingUp,
      unlocked: false,
      progress: 1847,
      total: 2100,
      rarity: "legendary"
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "border-gray-400 bg-gray-50 dark:bg-gray-900";
      case "uncommon":
        return "border-green-400 bg-green-50 dark:bg-green-900/20";
      case "rare":
        return "border-blue-400 bg-blue-50 dark:bg-blue-900/20";
      case "epic":
        return "border-purple-400 bg-purple-50 dark:bg-purple-900/20";
      case "legendary":
        return "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20";
      default:
        return "border-gray-400 bg-gray-50 dark:bg-gray-900";
    }
  };

  const getRarityBadgeColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
      case "uncommon":
        return "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200";
      case "rare":
        return "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200";
      case "epic":
        return "bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-200";
      case "legendary":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5" />
          Achievements
        </CardTitle>
        <CardDescription>
          Progress: {unlockedCount}/{achievements.length} achievements unlocked
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => {
            const IconComponent = achievement.icon;
            
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.unlocked
                    ? getRarityColor(achievement.rarity)
                    : "border-muted bg-muted/20 opacity-60"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked ? "bg-background" : "bg-muted"
                  }`}>
                    <IconComponent className={`h-5 w-5 ${
                      achievement.unlocked ? "text-foreground" : "text-muted-foreground"
                    }`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate">{achievement.title}</h4>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getRarityBadgeColor(achievement.rarity)}`}
                      >
                        {achievement.rarity}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2">
                      {achievement.description}
                    </p>
                    
                    {achievement.unlocked ? (
                      <p className="text-xs text-success">
                        Unlocked {achievement.unlockedAt}
                      </p>
                    ) : (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-muted-foreground">
                            {achievement.progress}/{achievement.total}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5">
                          <div
                            className="bg-primary h-1.5 rounded-full transition-all"
                            style={{
                              width: `${((achievement.progress || 0) / (achievement.total || 1)) * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};