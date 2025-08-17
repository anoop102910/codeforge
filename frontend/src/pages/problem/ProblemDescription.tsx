import { Problem } from './types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '../../styles/markdown.css';

interface ProblemDescriptionProps {
  problem: Problem;
}

const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'text-green-600';
    case 'medium':
      return 'text-yellow-600';
    case 'hard':
      return 'text-red-600';
    default:
      return 'text-gray-600';
  }
};

export const ProblemDescription = ({ problem }: ProblemDescriptionProps) => {
  return (
    <div className="space-y-6 text-[var(--smash-depth-10)]">
      <div>
        <h1 className="text-2xl font-bold mb-2">{problem.title}</h1>
        <div className="flex gap-4 text-sm">
          <span className={`font-medium ${getDifficultyColor(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
          <span className="text-[var(--smash-depth-7)]">Acceptance: {problem.acceptance}%</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold mb-2">Description</h2>
          <div className="markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{problem.description}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
