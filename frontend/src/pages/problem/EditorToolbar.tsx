import { Language } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface EditorToolbarProps {
  onSubmit: () => void;
  onLanguageChange: (language: Language) => void;
  pending: boolean;
  language: Language;
}

export const EditorToolbar = ({
  onSubmit,
  onLanguageChange,
  pending,
  language,
}: EditorToolbarProps) => {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <Select value={language} onValueChange={(value) => onLanguageChange(value as Language)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a language" />
        </SelectTrigger>
        <SelectContent>
          {Object.values(Language).map((lang) => (
            <SelectItem key={lang} value={lang}>
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button onClick={onSubmit} disabled={pending}>
        {pending ? 'Submitting...' : 'Submit'}
      </Button>
    </div>
  );
};
