import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";
import { TrendingUp } from "lucide-react";

interface ProblemStatsProps {
  stats: {
    easy: number;
    medium: number;
    hard: number;
    byCategory: Record<string, number>;
  };
}

export const ProblemStats = ({ stats }: ProblemStatsProps) => {
  const difficultyData = [
    { name: "Easy", value: stats.easy, color: "hsl(var(--success))" },
    { name: "Medium", value: stats.medium, color: "hsl(var(--warning))" },
    { name: "Hard", value: stats.hard, color: "hsl(var(--destructive))" }
  ];

  const categoryData = Object.entries(stats.byCategory).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Problem Statistics
        </CardTitle>
        <CardDescription>Breakdown of solved problems by difficulty and category</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Difficulty Distribution */}
        <div>
          <h4 className="font-medium mb-4">By Difficulty</h4>
          <div className="flex items-center gap-6">
            <div className="h-32 w-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={60}
                    dataKey="value"
                  >
                    {difficultyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {difficultyData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div>
          <h4 className="font-medium mb-4">By Category</h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <XAxis 
                  dataKey="name" 
                  fontSize={10}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis fontSize={10} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};