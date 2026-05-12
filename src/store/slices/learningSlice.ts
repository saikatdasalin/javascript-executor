import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { LearningState, QuizResult } from '../../types'

const initialState: LearningState = {
  currentLesson: null,
  completedLessons: [],
  tutorialProgress: {},
  quizResults: [],
  userProgress: 0,
};

const learningSlice = createSlice({
  name: 'learning',
  initialState,
  reducers: {
    setCurrentLesson: (state, action: PayloadAction<string | null>) => {
      state.currentLesson = action.payload;
    },
    markLessonComplete: (state, action: PayloadAction<string>) => {
      if (!state.completedLessons.includes(action.payload)) {
        state.completedLessons.push(action.payload);
        state.userProgress = Math.min(100, state.userProgress + 5);
      }
    },
    setTutorialProgress: (
      state,
      action: PayloadAction<{ tutorialId: string; progress: number }>
    ) => {
      state.tutorialProgress[action.payload.tutorialId] = action.payload.progress;
    },
    addQuizResult: (state, action: PayloadAction<QuizResult>) => {
      state.quizResults.push(action.payload);
    },
    setUserProgress: (state, action: PayloadAction<number>) => {
      state.userProgress = Math.max(0, Math.min(100, action.payload));
    },
    resetLearning: (state) => {
      state.currentLesson = null;
      state.completedLessons = [];
      state.tutorialProgress = {};
      state.quizResults = [];
      state.userProgress = 0;
    },
    loadLearningState: (state, action: PayloadAction<LearningState>) => {
      return action.payload;
    },
  },
});

export const {
  setCurrentLesson,
  markLessonComplete,
  setTutorialProgress,
  addQuizResult,
  setUserProgress,
  resetLearning,
  loadLearningState,
} = learningSlice.actions;

export default learningSlice.reducer;
