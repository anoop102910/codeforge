import { useState } from "react";
import { Calendar, Trophy, Target, TrendingUp, Code, Award, Flame } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ActivityHeatmap } from "@/components/profile/ActivityHeatmap";
import { ProblemStats } from "@/components/profile/ProblemStats";
import { RatingChart } from "@/components/profile/RatingChart";
import { RecentActivity } from "@/components/profile/RecentActivity";
import { Achievements } from "@/components/profile/Achievements";

const Profile = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState("6m");

  const userProfile = {
    name: "Alex Chen",
    username: "alexcoder",
    email: "alex.chen@example.com",
    avatar: "/placeholder.svg",
    joinDate: "March 2023",
    currentStreak: 12,
    maxStreak: 47,
    totalProblems: 342,
    contestsAttended: 18,
    currentRating: 1847,
    maxRating: 1952,
    platforms: {
      github: "alexcoder",
      leetcode: "alex_codes",
      codeforces: "alexcoder123"
    }
  };

  const stats = {
    easy: 156,
    medium: 142,
    hard: 44,
    byCategory: {
      "Array": 78,
      "Dynamic Programming": 45,
      "Graph": 32,
      "Tree": 41,
      "String": 52,
      "Math": 28,
      "Greedy": 35,
      "Two Pointers": 31
    }
  };

  return (
    <div className="">
      <main className="container py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="h-24 w-24">
              <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
              <AvatarFallback className="text-xl">{userProfile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h1 className="font-display text-3xl md:text-4xl mb-2">{userProfile.name}</h1>
              <p className="text-muted-foreground mb-4">@{userProfile.username} • Joined {userProfile.joinDate}</p>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Flame className="h-4 w-4 text-orange-500" />
                  <span>{userProfile.currentStreak} day streak</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Trophy className="h-4 w-4 text-yellow-500" />
                  <span>Rating: {userProfile.currentRating}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-4 w-4 text-green-500" />
                  <span>{userProfile.totalProblems} problems solved</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">GitHub: {userProfile.platforms.github}</Badge>
                <Badge variant="secondary">LeetCode: {userProfile.platforms.leetcode}</Badge>
                <Badge variant="secondary">Codeforces: {userProfile.platforms.codeforces}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Solved</CardTitle>
              <Code className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display">{userProfile.totalProblems}</div>
              <div className="flex gap-2 text-xs text-muted-foreground mt-1">
                <span className="text-success">Easy: {stats.easy}</span>
                <span className="text-warning">Medium: {stats.medium}</span>
                <span className="text-destructive">Hard: {stats.hard}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Rating</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display">{userProfile.currentRating}</div>
              <p className="text-xs text-muted-foreground">Max: {userProfile.maxRating}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display">{userProfile.currentStreak}</div>
              <p className="text-xs text-muted-foreground">Max: {userProfile.maxStreak} days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contests</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display">{userProfile.contestsAttended}</div>
              <p className="text-xs text-muted-foreground">Participated</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="stats">Statistics</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ActivityHeatmap />
              <RatingChart timeRange={selectedTimeRange} onTimeRangeChange={setSelectedTimeRange} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProblemStats stats={stats} />
              <RecentActivity />
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="space-y-6">
              <ActivityHeatmap />
              <RecentActivity />
            </div>
          </TabsContent>

          <TabsContent value="stats">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProblemStats stats={stats} />
              <RatingChart timeRange={selectedTimeRange} onTimeRangeChange={setSelectedTimeRange} />
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <Achievements />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;