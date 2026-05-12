// Execution Engine Types
export interface StackFrame {
  id: string;
  functionName: string;
  variables: Record<string, unknown>;
  lineNumber: number;
  createdAt: number;
}

export interface CallStack {
  frames: StackFrame[];
  maxDepth: number;
}

export interface ExecutionContext {
  type: 'global' | 'function' | 'eval';
  variableEnvironment: Record<string, unknown>;
  lexicalEnvironment: Record<string, unknown>;
  thisBinding: unknown;
}

export interface HeapObject {
  id: string;
  type: 'object' | 'array' | 'function' | 'primitive';
  value: unknown;
  size: number;
  references: string[];
}

export interface MemoryHeap {
  objects: HeapObject[];
  totalSize: number;
}

export interface EventLoopState {
  callStack: CallStack;
  taskQueue: Task[];
  microtaskQueue: Task[];
  webApis: WebAPI[];
  eventLoop: EventLoopPhase;
}

export interface Task {
  id: string;
  type: 'macro' | 'micro';
  callback: () => unknown;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startTime?: number;
  endTime?: number;
  error?: string;
}

export interface WebAPI {
  id: string;
  type: 'setTimeout' | 'fetch' | 'requestAnimationFrame' | 'other';
  status: 'pending' | 'completed';
  result?: unknown;
}

export type EventLoopPhase = 'idle' | 'checking' | 'executing' | 'rendering';

// Code Execution Types
export interface CodeExecution {
  id: string;
  code: string;
  status: 'idle' | 'running' | 'paused' | 'completed' | 'error';
  output: ExecutionOutput[];
  error?: ExecutionError;
  executionTime: number;
  speed: number; // 1x to 4x
  currentLine: number;
  callStack: CallStack;
  memoryHeap: MemoryHeap;
  eventLoop: EventLoopState;
}

export interface ExecutionOutput {
  id: string;
  type: 'log' | 'warn' | 'error' | 'info';
  message: string;
  timestamp: number;
  stackTrace?: string;
}

export interface ExecutionError {
  message: string;
  type: string;
  lineNumber: number;
  columnNumber: number;
  stackTrace: string;
}

// Visualization Types
export interface VisualizerState {
  isExpanded: boolean;
  isAnimating: boolean;
  animationSpeed: number;
  highlightedElement?: string;
  selectedFrame?: string;
}

export interface AnimationConfig {
  duration: number;
  delay: number;
  easing: string;
  repeat?: boolean;
}

// Editor Types
export interface EditorState {
  code: string;
  language: 'javascript' | 'typescript';
  fontSize: number;
  theme: 'light' | 'dark';
  lineNumbers: boolean;
  wordWrap: boolean;
}

// Redux State Types
export interface ExecutionState {
  execution: CodeExecution | null;
  isPlaying: boolean;
  isPaused: boolean;
  stepIndex: number;
  breakpoints: number[];
  watchExpressions: string[];
}

export interface VisualizationState {
  activeVisualizer: string;
  visualizers: Record<string, VisualizerState>;
  splitView: boolean;
  panelSizes: {
    editor: number;
    visualizer: number;
  };
}

export interface EditorSliceState extends EditorState {
  recentSnippets: CodeSnippet[];
  savedSnippets: CodeSnippet[];
}

export interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: number;
  lastModified: number;
}

export interface ThemeState {
  mode: 'light' | 'dark';
  accentColor: string;
  primaryColor: string;
}

export interface LearningState {
  currentLesson: string | null;
  completedLessons: string[];
  tutorialProgress: Record<string, number>;
  quizResults: QuizResult[];
  userProgress: number;
}

export interface QuizResult {
  id: string;
  quizId: string;
  score: number;
  maxScore: number;
  completedAt: number;
  answers: Record<string, string>;
}

// Learning Hub Types
export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  examples: LessonExample[];
  resources: Resource[];
}

export interface LessonExample {
  id: string;
  title: string;
  code: string;
  explanation: string;
  expectedOutput: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'article' | 'video' | 'interactive' | 'challenge';
  url: string;
  duration?: number;
}

// Component Props Types
export interface DashboardProps {
  isLoading?: boolean;
  children?: React.ReactNode;
}

export interface PlaygroundProps {
  code?: string;
  onExecute?: (code: string) => void;
}

// Event Loop Visualizer Types
export interface EventLoopVisualizerState {
  callStackItems: StackFrame[];
  taskQueueItems: Task[];
  microtaskQueueItems: Task[];
  webAPIItems: WebAPI[];
  isAnimating: boolean;
  currentPhase: EventLoopPhase;
}

// Performance Monitoring Types
export interface PerformanceMetrics {
  executionTime: number;
  memoryUsed: number;
  callStackDepth: number;
  functionCalls: number;
  eventLoopIterations: number;
}

export interface PerformanceData {
  timestamp: number;
  metrics: PerformanceMetrics;
}

// Navigation Types
export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  category?: string;
  children?: NavigationItem[];
}
