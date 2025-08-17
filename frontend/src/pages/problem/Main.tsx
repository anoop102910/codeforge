import { useParams } from 'react-router-dom';
import { ProblemDescription } from './ProblemDescription';
import { CodeEditor } from './CodeEditor';
import { EditorToolbar } from './EditorToolbar';
import '@/styles/editor.css';
import { useState, useRef, useEffect } from 'react';
import { Language } from '@/types';
import { ConsoleError } from './ConsoleError';
import { TestResults } from './TestResults';
import { apiService } from '@/services/api.service';
import { useOne } from '@/hooks/use-one';
import { Problem } from './types';

const DEFAULT_CODE = {
  [Language.CPP]: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello, World!" << endl;
}
  `,
  [Language.PYTHON]: `print("Hello, World!")
  `,
  [Language.JAVASCRIPT]: `console.log("Hello, World!"); 
  `,
  [Language.JAVA]: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`,
};

export const ProblemPage = () => {
  const { slug } = useParams();
  const {
    data: problemData,
    isLoading,
    error,
  } = useOne<{ data: Problem }>({ resource: 'problems', id: slug });
  const [language, setLanguage] = useState<Language>(Language.PYTHON);
  const [editorCode, setEditorCode] = useState<string>(DEFAULT_CODE[language]);
  const [pending, setPending] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('description');
  const [consoleError, setConsoleError] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{
    correct_cases: number;
    incorrect_cases: number;
    result: boolean;
  } | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const countRef = useRef<number>(0);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!problemData) {
    return <div>Problem not found</div>;
  }

  const problem = problemData.data;

  const handleSubmit = async () => {
    setPending(true);
    try {
      const submissionReponse = await apiService.code.submit({
        code: editorCode,
        language,
        problemId: problem.id,
      });

      intervalRef.current = setInterval(async () => {
        countRef.current++;
        if (countRef.current > 10) {
          countRef.current = 0;
          clearInterval(intervalRef.current!);
          setConsoleError('Time limit exceeded');
          setActiveTab('console');
          setPending(false);
          return;
        }
        try {
          const userCodeResponse = await apiService.code.get_user_code(
            submissionReponse.user_code_id
          );

          console.log(userCodeResponse);

          if (userCodeResponse.status === 'pending') {
            return;
          }

          if (userCodeResponse.status === 'completed') {
            countRef.current = 0;
            setPending(false);
            clearInterval(intervalRef.current!);
            if (userCodeResponse.result === 'accepted') {
              setConsoleError(null);
              setTestResult({
                correct_cases: userCodeResponse.correct_cases,
                incorrect_cases: userCodeResponse.incorrect_cases,
                result: true,
              });
              setActiveTab('results');
            } else if (userCodeResponse.result === 'wrong_answer') {
              setConsoleError(null);
              setTestResult({
                correct_cases: userCodeResponse.correct_cases,
                incorrect_cases: userCodeResponse.incorrect_cases,
                result: false,
              });
              setActiveTab('results');
            } else {
              setConsoleError(userCodeResponse.error_message);
              setTestResult(null);
              setActiveTab('console');
            }
          }
        } catch (error) {
          countRef.current = 0;
          clearInterval(intervalRef.current!);
          setPending(false);
          setConsoleError('An error occurred while fetching the results.');
          setActiveTab('console');
        }
      }, 1000);
    } catch (error) {
      setPending(false);
      setConsoleError('An error occurred during submission.');
      setActiveTab('console');
    }
  };

  const handleLanguageChange = (language: Language) => {
    setLanguage(language);
    setEditorCode(DEFAULT_CODE[language]);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-4 p-4">
      <div className="flex-1 flex flex-col rounded-xl overflow-hidden glass">
        <div className="flex-shrink-0 flex items-center px-4 pt-2">
          <button
            onClick={() => handleTabChange('description')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === 'description'
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Description
          </button>
          {testResult && (
            <button
              onClick={() => handleTabChange('results')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'results'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Results
            </button>
          )}
          {consoleError && (
            <button
              onClick={() => handleTabChange('console')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'console'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Console
            </button>
          )}
        </div>
        <div className="flex-1 p-4 overflow-y-auto bg-secondary rounded-b-xl">
          {activeTab === 'description' && <ProblemDescription problem={problem} />}
          {activeTab === 'console' && consoleError && <ConsoleError error={consoleError} />}
          {activeTab === 'results' && testResult && <TestResults results={testResult} />}
        </div>
      </div>

      <div className="flex-1 flex flex-col rounded-xl overflow-hidden glass">
        <EditorToolbar
          onSubmit={handleSubmit}
          language={language}
          onLanguageChange={handleLanguageChange}
          pending={pending}
        />
        <CodeEditor language={language} code={editorCode} setCode={setEditorCode} />
      </div>
    </div>
  );
};
