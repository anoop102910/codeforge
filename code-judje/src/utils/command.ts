export const getCommand = (fileName: string): Record<string, string[]> => {
  return {
    python: ['python3', '/app/codes/' + fileName],
    java: [
      'javac',
      '/app/codes/' + fileName,
      '&&',
      'java',
      '-cp',
      '/app',
      fileName.replace('.java', ''),
    ],
    cpp: [
      'g++',
      '/app/codes/' + fileName,
      '-o',
      '/app/codes/' + fileName,
      '&&',
      '/app/codes/' + fileName,
    ],
    javascript: ['node', '/app/codes/' + fileName],
    ruby: ['ruby', '/app/codes/' + fileName],
    go: ['go', 'run', '/app/codes/' + fileName],
    csharp: [
      'dotnet',
      'build',
      '/app/codes/' + fileName.replace('.csproj', ''),
      '&&',
      'dotnet',
      'run',
      '--project',
      '/app/codes/' + fileName.replace('.csproj', ''),
    ],
    php: ['php', '/app/codes/' + fileName],
  };
};
