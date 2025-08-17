import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ExternalLink, CheckCircle, XCircle } from "lucide-react";

export const RecentActivity = () => {
  const recentProblems = [
    {
      id: "1",
      name: "Two Sum",
      platform: "LeetCode",
      difficulty: "Easy",
      status: "Solved",
      date: "2 hours ago",
      tags: ["Array", "Hash Table"],
      time: "15 mins"
    },
    {
      id: "2",
      name: "Binary Tree Inorder Traversal",
      platform: "LeetCode",
      difficulty: "Easy",
      status: "Solved",
      date: "1 day ago",
      tags: ["Tree", "DFS"],
      time: "22 mins"
    },
    {
      id: "3",
      name: "Longest Palindromic Substring",
      platform: "CodeChef",
      difficulty: "Medium",
      status: "Attempted",
      date: "2 days ago",
      tags: ["String", "Dynamic Programming"],
      time: "45 mins"
    },
    {
      id: "4",
      name: "Merge k Sorted Lists",
      platform: "Codeforces",
      difficulty: "Hard",
      status: "Solved",
      date: "3 days ago",
      tags: ["Linked List", "Heap"],
      time: "1h 20m"
    },
    {
      id: "5",
      name: "Valid Parentheses",
      platform: "LeetCode",
      difficulty: "Easy",
      status: "Solved",
      date: "4 days ago",
      tags: ["Stack", "String"],
      time: "8 mins"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-success/20 text-success-foreground border-success/30";
      case "medium":
        return "bg-warning/20 text-warning-foreground border-warning/30";
      case "hard":
        return "bg-destructive/20 text-destructive-foreground border-destructive/30";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    return status === "Solved" ? (
      <CheckCircle className="h-4 w-4 text-success" />
    ) : (
      <XCircle className="h-4 w-4 text-warning" />
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
        <CardDescription>Your latest problem-solving sessions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentProblems.map((problem) => (
            <div
              key={problem.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {getStatusIcon(problem.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium truncate">{problem.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {problem.platform}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant="outline" className={getDifficultyColor(problem.difficulty)}>
                      {problem.difficulty}
                    </Badge>
                    <span>•</span>
                    <span>{problem.time}</span>
                    <span>•</span>
                    <span>{problem.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {problem.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="flex-shrink-0">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <Button variant="outline">View All Activity</Button>
        </div>
      </CardContent>
    </Card>
  );
};