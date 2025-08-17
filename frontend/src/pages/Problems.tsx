import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle, Circle, XCircle, Eye } from 'lucide-react';
import { useList } from '@/hooks/use-list';
import { Link } from 'react-router-dom';

interface Problem {
  id: number;
  slug: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  acceptance: number;
  tags: { id: number; name: string; description?: string }[];
  status?: 'solved' | 'attempted' | 'unsolved';
}

interface ProblemListProps {
  problems: Problem[];
}

interface FiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  difficultyFilter: string;
  setDifficultyFilter: (difficulty: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
}

interface StatusCellProps {
  status: 'solved' | 'attempted' | 'unsolved';
}

interface DifficultyBadgeProps {
  difficulty: 'easy' | 'medium' | 'hard';
}

const StatusCell = ({ status }: StatusCellProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'solved':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'attempted':
        return <XCircle className="h-4 w-4 text-warning" />;
      case 'unsolved':
        return <Circle className="h-4 w-4 text-muted-foreground" />;
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />;
    }
  };
  return getStatusIcon(status);
};

const DifficultyBadge = ({ difficulty }: DifficultyBadgeProps) => {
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
  return (
    <Badge variant="outline" className={getDifficultyColor(difficulty)}>
      {difficulty}
    </Badge>
  );
};

const ProblemList = ({ problems }: ProblemListProps) => (
  <div className="border border-border rounded-lg overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">Status</TableHead>
          <TableHead className="w-16">ID</TableHead>
          <TableHead>Title</TableHead>
          <TableHead className="w-24">Difficulty</TableHead>
          <TableHead className="w-24">Acceptance</TableHead>
          <TableHead>Tags</TableHead>
          <TableHead className="w-20">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {problems.map((problem, rowIndex) => (
          <TableRow key={`${problem.id}-${rowIndex}`} className="hover:bg-muted/50">
            <TableCell>
              <StatusCell status={problem.status || 'unsolved'} />
            </TableCell>
            <TableCell className="font-mono text-sm">{problem.id}</TableCell>
            <TableCell className="font-medium">{problem.title}</TableCell>
            <TableCell>
              <DifficultyBadge difficulty={problem.difficulty} />
            </TableCell>
            <TableCell className="text-muted-foreground">{problem.acceptance}%</TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {problem.tags.slice(0, 2).map((tag, index) => (
                  <Badge key={`${problem.id}-tag-${index}`} variant="secondary" className="text-xs">
                    {tag.name}
                  </Badge>
                ))}

                {problem.tags.length > 2 && (
                  <Badge
                    key={`${problem.id}-remaining-tags`}
                    variant="secondary"
                    className="text-xs"
                  >
                    +{problem.tags.length - 2}
                  </Badge>
                )}
              </div>
            </TableCell>
            <TableCell>
              <Link to={`/problems/${problem.slug}`} className="text-primary hover:underline">
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const Filters = ({
  searchTerm,
  setSearchTerm,
  difficultyFilter,
  setDifficultyFilter,
  statusFilter,
  setStatusFilter,
}: FiltersProps) => (
  <div className="flex flex-col sm:flex-row gap-4 mb-8">
    <Input
      placeholder="Search by title, ID, or tags..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="sm:max-w-xs"
    />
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
    <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      className="px-3 py-2 rounded-md border border-input bg-background text-sm"
    >
      <option value="all">All Status</option>
      <option value="solved">Solved</option>
      <option value="attempted">Attempted</option>
      <option value="unsolved">Unsolved</option>
    </select>
  </div>
);

const Problems = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const { data, isLoading, isError } = useList<{ data: Problem[] }>({
    resource: 'problems',
    filters: {
      searchTerm,
      difficultyFilter,
      statusFilter,
    },
  });

  const problems = data?.data || [];

  return (
    <div>
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl mb-2">Problems</h1>
          <p className="text-muted-foreground">Practice coding problems and improve your skills</p>
        </div>

        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          difficultyFilter={difficultyFilter}
          setDifficultyFilter={setDifficultyFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {isLoading && (
          <div className="text-center py-12 text-muted-foreground">Loading problems...</div>
        )}
        {isError && (
          <div className="text-center py-12 text-destructive">Error loading problems.</div>
        )}

        {!isLoading && !isError && (
          <>
            <ProblemList problems={problems} />
            {problems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No problems found matching your criteria.</p>
              </div>
            )}
            <div className="mt-6 text-sm text-muted-foreground">
              Showing {problems.length} problems
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Problems;
