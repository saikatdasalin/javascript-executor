import { configureStore } from '@reduxjs/toolkit';
import executionReducer from './slices/executionSlice';
import visualizationReducer from './slices/visualizationSlice';
import editorReducer from './slices/editorSlice';
import themeReducer from './slices/themeSlice';
import learningReducer from './slices/learningSlice';

export const store = configureStore({
  reducer: {
    execution: executionReducer,
    visualization: visualizationReducer,
    editor: editorReducer,
    theme: themeReducer,
    learning: learningReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['execution/setExecution'],
        ignoredPaths: ['execution.execution.execution.callStack.frames'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
