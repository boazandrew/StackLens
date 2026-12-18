import { create } from 'zustand';
import type { PlaybackState, RendererMode, SimulationState } from '@/engine/types';

interface SimulationStore {
  simulation: SimulationState;
  stepForward: () => void;
  stepBackward: () => void;
  resetSimulation: () => void;
  setRendererMode: (mode: RendererMode) => void;
}

const initialPlayback: PlaybackState = {
  status: 'idle',
  currentStepIndex: 0,
  totalSteps: 4,
  currentTimeMs: 0,
  durationMs: 4000,
  speed: 1,
  loop: false,
};

function createInitialSimulationState(): SimulationState {
  return {
    lessonId: 'request-response',
    sceneId: 'client-server',
    rendererMode: '2d',
    playback: { ...initialPlayback },
    objects: {},
    events: [],
    activeEventIds: [],
    parameters: {},
    revision: 0,
  };
}

export const useSimulationStore = create<SimulationStore>((set) => ({
  simulation: createInitialSimulationState(),
  stepForward: () =>
    set((state) => {
      const maxIndex = Math.max(0, state.simulation.playback.totalSteps - 1);
      const nextIndex = Math.min(state.simulation.playback.currentStepIndex + 1, maxIndex);
      return {
        simulation: {
          ...state.simulation,
          playback: {
            ...state.simulation.playback,
            currentStepIndex: nextIndex,
            status: nextIndex === maxIndex ? 'completed' : 'paused',
          },
          revision: state.simulation.revision + 1,
        },
      };
    }),
  stepBackward: () =>
    set((state) => {
      const prevIndex = Math.max(0, state.simulation.playback.currentStepIndex - 1);
      return {
        simulation: {
          ...state.simulation,
          playback: {
            ...state.simulation.playback,
            currentStepIndex: prevIndex,
            status: prevIndex === 0 ? 'idle' : 'paused',
          },
          revision: state.simulation.revision + 1,
        },
      };
    }),
  resetSimulation: () =>
    set({
      simulation: createInitialSimulationState(),
    }),
  setRendererMode: (mode) =>
    set((state) => ({
      simulation: {
        ...state.simulation,
        rendererMode: mode,
        revision: state.simulation.revision + 1,
      },
    })),
}));
