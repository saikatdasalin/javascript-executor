import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { CodeExecution, ExecutionState, ExecutionOutput, CallStack, MemoryHeap } from '../../types'

const initialState: ExecutionState = {
  execution: null,
  isPlaying: false,
  isPaused: false,
  stepIndex: 0,
  breakpoints: [],
  watchExpressions: [],
};

const executionSlice = createSlice({
  name: 'execution',
  initialState,
  reducers: {
    setExecution: (state, action: PayloadAction<CodeExecution>) => {
      state.execution = action.payload;
    },
    updateExecutionStatus: (state, action: PayloadAction<CodeExecution['status']>) => {
      if (state.execution) {
        state.execution.status = action.payload;
      }
    },
    play: (state) => {
      state.isPlaying = true;
      state.isPaused = false;
    },
    pause: (state) => {
      state.isPlaying = false;
      state.isPaused = true;
    },
    resume: (state) => {
      state.isPlaying = true;
      state.isPaused = false;
    },
    reset: (state) => {
      state.execution = null;
      state.isPlaying = false;
      state.isPaused = false;
      state.stepIndex = 0;
    },
    step: (state) => {
      state.stepIndex += 1;
    },
    addOutput: (state, action: PayloadAction<ExecutionOutput>) => {
      if (state.execution) {
        state.execution.output.push(action.payload);
      }
    },
    clearOutput: (state) => {
      if (state.execution) {
        state.execution.output = [];
      }
    },
    setCurrentLine: (state, action: PayloadAction<number>) => {
      if (state.execution) {
        state.execution.currentLine = action.payload;
      }
    },
    updateCallStack: (state, action: PayloadAction<CallStack>) => {
      if (state.execution) {
        state.execution.callStack = action.payload;
      }
    },
    updateMemoryHeap: (state, action: PayloadAction<MemoryHeap>) => {
      if (state.execution) {
        state.execution.memoryHeap = action.payload;
      }
    },
    setSpeed: (state, action: PayloadAction<number>) => {
      if (state.execution) {
        state.execution.speed = Math.max(1, Math.min(4, action.payload));
      }
    },
    addBreakpoint: (state, action: PayloadAction<number>) => {
      if (!state.breakpoints.includes(action.payload)) {
        state.breakpoints.push(action.payload);
      }
    },
    removeBreakpoint: (state, action: PayloadAction<number>) => {
      state.breakpoints = state.breakpoints.filter((bp) => bp !== action.payload);
    },
    addWatchExpression: (state, action: PayloadAction<string>) => {
      if (!state.watchExpressions.includes(action.payload)) {
        state.watchExpressions.push(action.payload);
      }
    },
    removeWatchExpression: (state, action: PayloadAction<string>) => {
      state.watchExpressions = state.watchExpressions.filter((expr) => expr !== action.payload);
    },
    setExecutionError: (
      state,
      action: PayloadAction<{ message: string; type: string; lineNumber: number }>
    ) => {
      if (state.execution) {
        state.execution.error = {
          ...action.payload,
          columnNumber: 0,
          stackTrace: '',
        };
        state.execution.status = 'error';
      }
    },
  },
});

export const {
  setExecution,
  updateExecutionStatus,
  play,
  pause,
  resume,
  reset,
  step,
  addOutput,
  clearOutput,
  setCurrentLine,
  updateCallStack,
  updateMemoryHeap,
  setSpeed,
  addBreakpoint,
  removeBreakpoint,
  addWatchExpression,
  removeWatchExpression,
  setExecutionError,
} = executionSlice.actions;

export default executionSlice.reducer;
