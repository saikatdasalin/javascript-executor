import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { EditorSliceState, CodeSnippet } from '../../types'

const initialState: EditorSliceState = {
  code: '',
  language: 'javascript',
  fontSize: 14,
  theme: 'dark',
  lineNumbers: true,
  wordWrap: true,
  recentSnippets: [],
  savedSnippets: [],
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    setCode: (state, action: PayloadAction<string>) => {
      state.code = action.payload;
    },
    setLanguage: (state, action: PayloadAction<'javascript' | 'typescript'>) => {
      state.language = action.payload;
    },
    setFontSize: (state, action: PayloadAction<number>) => {
      state.fontSize = Math.max(10, Math.min(32, action.payload));
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    toggleLineNumbers: (state) => {
      state.lineNumbers = !state.lineNumbers;
    },
    toggleWordWrap: (state) => {
      state.wordWrap = !state.wordWrap;
    },
    addRecentSnippet: (state, action: PayloadAction<CodeSnippet>) => {
      const existing = state.recentSnippets.findIndex((s) => s.id === action.payload.id);
      if (existing !== -1) {
        state.recentSnippets.splice(existing, 1);
      }
      state.recentSnippets.unshift(action.payload);
      state.recentSnippets = state.recentSnippets.slice(0, 10); // Keep last 10
    },
    addSavedSnippet: (state, action: PayloadAction<CodeSnippet>) => {
      const existing = state.savedSnippets.findIndex((s) => s.id === action.payload.id);
      if (existing !== -1) {
        state.savedSnippets[existing] = action.payload;
      } else {
        state.savedSnippets.push(action.payload);
      }
    },
    removeSavedSnippet: (state, action: PayloadAction<string>) => {
      state.savedSnippets = state.savedSnippets.filter((s) => s.id !== action.payload);
    },
    clearRecentSnippets: (state) => {
      state.recentSnippets = [];
    },
    setSavedSnippets: (state, action: PayloadAction<CodeSnippet[]>) => {
      state.savedSnippets = action.payload;
    },
    setRecentSnippets: (state, action: PayloadAction<CodeSnippet[]>) => {
      state.recentSnippets = action.payload;
    },
  },
});

export const {
  setCode,
  setLanguage,
  setFontSize,
  setTheme,
  toggleLineNumbers,
  toggleWordWrap,
  addRecentSnippet,
  addSavedSnippet,
  removeSavedSnippet,
  clearRecentSnippets,
  setSavedSnippets,
  setRecentSnippets,
} = editorSlice.actions;

export default editorSlice.reducer;
