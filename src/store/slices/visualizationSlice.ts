import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { VisualizationState } from '../../types'

const initialState: VisualizationState = {
  activeVisualizer: 'callStack',
  visualizers: {
    callStack: { isExpanded: true, isAnimating: false, animationSpeed: 1 },
    eventLoop: { isExpanded: true, isAnimating: false, animationSpeed: 1 },
    memoryHeap: { isExpanded: false, isAnimating: false, animationSpeed: 1 },
    scope: { isExpanded: false, isAnimating: false, animationSpeed: 1 },
    executionContext: { isExpanded: false, isAnimating: false, animationSpeed: 1 },
    timeline: { isExpanded: false, isAnimating: false, animationSpeed: 1 },
  },
  splitView: true,
  panelSizes: {
    editor: 50,
    visualizer: 50,
  },
};

const visualizationSlice = createSlice({
  name: 'visualization',
  initialState,
  reducers: {
    setActiveVisualizer: (state, action: PayloadAction<string>) => {
      state.activeVisualizer = action.payload;
    },
    toggleVisualizer: (state, action: PayloadAction<string>) => {
      const visualizer = state.visualizers[action.payload];
      if (visualizer) {
        visualizer.isExpanded = !visualizer.isExpanded;
      }
    },
    expandVisualizer: (state, action: PayloadAction<string>) => {
      const visualizer = state.visualizers[action.payload];
      if (visualizer) {
        visualizer.isExpanded = true;
      }
    },
    collapseVisualizer: (state, action: PayloadAction<string>) => {
      const visualizer = state.visualizers[action.payload];
      if (visualizer) {
        visualizer.isExpanded = false;
      }
    },
    setVisualizerAnimating: (
      state,
      action: PayloadAction<{ id: string; isAnimating: boolean }>
    ) => {
      const visualizer = state.visualizers[action.payload.id];
      if (visualizer) {
        visualizer.isAnimating = action.payload.isAnimating;
      }
    },
    setVisualizerAnimationSpeed: (
      state,
      action: PayloadAction<{ id: string; speed: number }>
    ) => {
      const visualizer = state.visualizers[action.payload.id];
      if (visualizer) {
        visualizer.animationSpeed = action.payload.speed;
      }
    },
    setVisualizerHighlight: (
      state,
      action: PayloadAction<{ id: string; element: string }>
    ) => {
      const visualizer = state.visualizers[action.payload.id];
      if (visualizer) {
        visualizer.highlightedElement = action.payload.element;
      }
    },
    toggleSplitView: (state) => {
      state.splitView = !state.splitView;
    },
    setSplitView: (state, action: PayloadAction<boolean>) => {
      state.splitView = action.payload;
    },
    setPanelSizes: (
      state,
      action: PayloadAction<{ editor: number; visualizer: number }>
    ) => {
      state.panelSizes = action.payload;
    },
    resetVisualization: (state) => {
      Object.values(state.visualizers).forEach((visualizer) => {
        visualizer.isAnimating = false;
        visualizer.highlightedElement = undefined;
      });
    },
  },
});

export const {
  setActiveVisualizer,
  toggleVisualizer,
  expandVisualizer,
  collapseVisualizer,
  setVisualizerAnimating,
  setVisualizerAnimationSpeed,
  setVisualizerHighlight,
  toggleSplitView,
  setSplitView,
  setPanelSizes,
  resetVisualization,
} = visualizationSlice.actions;

export default visualizationSlice.reducer;
