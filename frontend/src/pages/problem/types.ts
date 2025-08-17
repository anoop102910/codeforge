export interface Problem {
  id: number;
  title: string;
  slug: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptance: number;
  status: 'unsolved' | 'solved' | 'attempted';
  time_limit: number;
  memory_limit: number;
  tags: {
    id: number;
    name: string;
    description: string;
  }[];
}
