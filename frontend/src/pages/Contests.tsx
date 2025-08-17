import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Calendar, Clock, Users, Trophy } from 'lucide-react';

interface Contest {
  id: string;
  name: string;
  description: string;
  startTime: string;
  duration: string;
  participants: number;
  status: 'upcoming' | 'live' | 'ended';
  difficulty: 'easy' | 'medium' | 'hard';
  prize?: string;
}

const mockContests: Contest[] = [
  {
    id: '1',
    name: 'Weekly Algorithm Challenge',
    description: 'Test your skills with classic algorithms and data structures',
    startTime: '2024-08-15T10:00:00Z',
    duration: '2h',
    participants: 1247,
    status: 'upcoming',
    difficulty: 'medium',
    prize: '$500',
  },
  {
    id: '2',
    name: 'Dynamic Programming Marathon',
    description: 'Deep dive into DP problems from beginner to expert level',
    startTime: '2024-08-14T14:30:00Z',
    duration: '3h',
    participants: 892,
    status: 'live',
    difficulty: 'hard',
  },
  {
    id: '3',
    name: "Beginner's Binary Search",
    description: 'Perfect your binary search skills with guided problems',
    startTime: '2024-08-13T16:00:00Z',
    duration: '1h 30m',
    participants: 2156,
    status: 'ended',
    difficulty: 'easy',
  },
  {
    id: '4',
    name: 'Graph Theory Showdown',
    description: 'Master graphs with BFS, DFS, and shortest path algorithms',
    startTime: '2024-08-16T12:00:00Z',
    duration: '2h 30m',
    participants: 675,
    status: 'upcoming',
    difficulty: 'hard',
    prize: '$1000',
  },
  {
    id: '5',
    name: 'String Manipulation Sprint',
    description: 'Quick-fire string problems to boost your speed',
    startTime: '2024-08-17T09:00:00Z',
    duration: '1h',
    participants: 1453,
    status: 'upcoming',
    difficulty: 'medium',
  },
  {
    id: '6',
    name: 'Data Structure Fundamentals',
    description: 'Arrays, stacks, queues, and trees - back to basics',
    startTime: '2024-08-12T11:00:00Z',
    duration: '2h',
    participants: 3021,
    status: 'ended',
    difficulty: 'easy',
  },
];

const Contests = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  const filteredContests = mockContests.filter((contest) => {
    const matchesSearch =
      contest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contest.status === statusFilter;
    const matchesDifficulty = difficultyFilter === 'all' || contest.difficulty === difficultyFilter;

    return matchesSearch && matchesStatus && matchesDifficulty;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-success text-success-foreground';
      case 'upcoming':
        return 'bg-primary text-primary-foreground';
      case 'ended':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-success/20 text-success-foreground border-success/30';
      case 'medium':
        return 'bg-warning/20 text-warning-foreground border-warning/30';
      case 'hard':
        return 'bg-destructive/20 text-destructive-foreground border-destructive/30';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="">
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl mb-2">Contests</h1>
          <p className="text-muted-foreground">
            Compete with programmers worldwide in live coding contests
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Input
            placeholder="Search contests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="sm:max-w-xs"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="live">Live</option>
            <option value="ended">Ended</option>
          </select>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-3 py-2 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        {/* Contest Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredContests.map((contest) => (
            <Card key={contest.id} className="glass hover-scale">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="font-display text-lg">{contest.name}</CardTitle>
                  <div className="flex gap-2">
                    <Badge className={getStatusColor(contest.status)}>{contest.status}</Badge>
                    <Badge variant="outline" className={getDifficultyColor(contest.difficulty)}>
                      {contest.difficulty}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{contest.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{formatDate(contest.startTime)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{contest.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{contest.participants.toLocaleString()}</span>
                  </div>
                  {contest.prize && (
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-primary" />
                      <span className="text-primary font-medium">{contest.prize}</span>
                    </div>
                  )}
                </div>
                <Button
                  className="w-full"
                  variant={contest.status === 'live' ? 'hero' : 'outline'}
                  disabled={contest.status === 'ended'}
                >
                  {contest.status === 'live'
                    ? 'Join Now'
                    : contest.status === 'upcoming'
                    ? 'Register'
                    : 'View Results'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredContests.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No contests found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Contests;
