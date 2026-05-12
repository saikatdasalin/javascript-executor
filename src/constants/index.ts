// Navigation Constants
export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', path: '/', icon: 'Home' },
  { id: 'playground', label: 'Playground', path: '/playground', icon: 'Code' },
  { id: 'event-loop', label: 'Event Loop', path: '/event-loop', icon: 'GitBranch' },
  { id: 'call-stack', label: 'Call Stack', path: '/call-stack', icon: 'Layers' },
  { id: 'async', label: 'Async JS', path: '/async', icon: 'Zap' },
  { id: 'closures', label: 'Closures', path: '/closures', icon: 'Circle' },
  { id: 'hoisting', label: 'Hoisting', path: '/hoisting', icon: 'ArrowUp' },
  { id: 'react-render', label: 'React Render', path: '/react-render', icon: 'Boxes' },
  { id: 'learning', label: 'Learning Hub', path: '/learning', icon: 'BookOpen' },
  { id: 'about', label: 'About', path: '/about', icon: 'Info' },
];

// Example Code Snippets
export const EXAMPLE_SNIPPETS = {
  helloWorld: {
    title: 'Hello World',
    code: `console.log('Hello, JavaScript!');`,
    description: 'Your first program',
  },
  functionDeclaration: {
    title: 'Function Declaration',
    code: `function greet(name) {
  return 'Hello, ' + name;
}

console.log(greet('World'));`,
    description: 'Understanding functions and hoisting',
  },
  closure: {
    title: 'Closure Example',
    code: `function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}

const counter = outer();
counter(); // 1
counter(); // 2`,
    description: 'Understanding closures and scope',
  },
  eventLoop: {
    title: 'Event Loop Demo',
    code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');`,
    description: 'Understanding the event loop',
  },
  asyncAwait: {
    title: 'Async/Await',
    code: `async function fetchData() {
  console.log('Fetching...');
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('Done!');
}

fetchData();`,
    description: 'Understanding async/await',
  },
  recursion: {
    title: 'Recursion',
    code: `function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120`,
    description: 'Understanding recursion and call stack',
  },
};

// Theme Constants
export const THEMES = {
  light: {
    bg: '#ffffff',
    text: '#1a1a1a',
    primary: '#3b82f6',
    secondary: '#10b981',
    accent: '#f59e0b',
  },
  dark: {
    bg: '#0f172a',
    text: '#f0f9ff',
    primary: '#3b82f6',
    secondary: '#10b981',
    accent: '#f59e0b',
  },
};

// Animation Constants
export const ANIMATION_SPEEDS = {
  slow: 2000,
  normal: 1000,
  fast: 500,
  instant: 100,
};

export const ANIMATION_CONFIGS = {
  stackPush: { duration: 0.5, delay: 0.1 },
  stackPop: { duration: 0.3, delay: 0 },
  taskMove: { duration: 0.4, delay: 0.2 },
  eventLoop: { duration: 2, delay: 0.5 },
  codeHighlight: { duration: 0.2, delay: 0 },
};

// Execution Constants
export const MAX_EXECUTION_TIME = 30000; // 30 seconds
export const MAX_STACK_DEPTH = 1000;
export const MAX_MEMORY_HEAP = 1024 * 1024; // 1MB

// Console Types
export const CONSOLE_TYPES = ['log', 'warn', 'error', 'info'] as const;

// Code Editor Constants
export const EDITOR_LANGUAGES = ['javascript', 'typescript'] as const;
export const EDITOR_THEMES = ['light', 'dark'] as const;

// Learning Difficulties
export const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

// Visualization Types
export const VISUALIZER_TYPES = [
  'callStack',
  'eventLoop',
  'memoryHeap',
  'scope',
  'executionContext',
  'timeline',
] as const;

// UI Constants
export const SIDEBAR_WIDTH = 280;
export const MOBILE_BREAKPOINT = 768;
export const TABLET_BREAKPOINT = 1024;

// API Endpoints (mock)
export const API_ENDPOINTS = {
  lessons: '/api/lessons',
  snippets: '/api/snippets',
  execute: '/api/execute',
  visualize: '/api/visualize',
};

// Local Storage Keys
export const LOCAL_STORAGE_KEYS = {
  theme: 'js-executor:theme',
  editor: 'js-executor:editor',
  snippets: 'js-executor:snippets',
  preferences: 'js-executor:preferences',
  progress: 'js-executor:progress',
};

// Error Messages
export const ERROR_MESSAGES = {
  executionTimeout: 'Execution timeout exceeded',
  stackOverflow: 'Stack overflow detected',
  memoryLimit: 'Memory limit exceeded',
  syntaxError: 'Syntax error in code',
  runtimeError: 'Runtime error occurred',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  executionComplete: 'Execution completed successfully',
  snippetSaved: 'Snippet saved successfully',
  settingsSaved: 'Settings saved successfully',
};

// Keyboard Shortcuts
export const KEYBOARD_SHORTCUTS = {
  run: 'Ctrl+Enter',
  pause: 'Ctrl+Shift+Space',
  reset: 'Ctrl+Shift+R',
  step: 'Ctrl+Right',
  openSettings: 'Ctrl+,',
  toggleTheme: 'Ctrl+Shift+T',
  focusEditor: 'Ctrl+Shift+E',
  focusConsole: 'Ctrl+Shift+C',
};
