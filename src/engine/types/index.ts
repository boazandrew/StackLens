/**
 * Foundational simulation engine and curriculum contracts.
 * Kept strictly independent from React UI components, i18n, and renderers.
 */

export type LocalizedTextKey = string;

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type RendererMode = '2d' | '3d' | 'hybrid';

export type Vector3Tuple = readonly [number, number, number];

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed';

export type EasingName = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring';

export interface AnimationConfig {
  id: string;
  targetObjectId: string;
  property: 'position' | 'rotation' | 'scale' | 'opacity' | 'highlight' | 'pathProgress';
  from?: number | string | Vector3Tuple;
  to: number | string | Vector3Tuple;
  durationMs: number;
  delayMs?: number;
  easing?: EasingName;
  repeat?: number;
  yoyo?: boolean;
}

export interface SceneObject {
  id: string;
  kind:
    | 'client'
    | 'server'
    | 'database'
    | 'cache'
    | 'dns'
    | 'loadBalancer'
    | 'packet'
    | 'connection'
    | 'label'
    | 'group';
  labelKey: LocalizedTextKey;
  position: Vector3Tuple;
  rotation?: Vector3Tuple;
  scale?: Vector3Tuple;
  visible: boolean;
  assetPath?: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface SimulationEvent<TPayload = Record<string, unknown>> {
  id: string;
  type: string;
  timestampMs: number;
  stepIndex: number;
  sourceId?: string;
  targetId?: string;
  descriptionKey?: LocalizedTextKey;
  payload?: TPayload;
}

export interface PlaybackState {
  status: PlaybackStatus;
  currentStepIndex: number;
  totalSteps: number;
  currentTimeMs: number;
  durationMs: number;
  speed: number;
  loop: boolean;
}

export interface SimulationState {
  lessonId: string | null;
  sceneId: string | null;
  rendererMode: RendererMode;
  playback: PlaybackState;
  objects: Record<string, SceneObject>;
  events: SimulationEvent[];
  activeEventIds: string[];
  parameters: Record<string, string | number | boolean>;
  revision: number;
}

export interface LessonStep {
  id: string;
  index: number;
  titleKey: LocalizedTextKey;
  descriptionKey: LocalizedTextKey;
  durationMs: number;
  events: SimulationEvent[];
  animations: AnimationConfig[];
  codeExampleId?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  slug: string;
  titleKey: LocalizedTextKey;
  summaryKey: LocalizedTextKey;
  estimatedMinutes: number;
  sceneId: string;
  supportedRenderers: RendererMode[];
  steps: LessonStep[];
  quizId?: string;
}

export interface Module {
  id: string;
  slug: string;
  titleKey: LocalizedTextKey;
  descriptionKey: LocalizedTextKey;
  difficulty: DifficultyLevel;
  order: number;
  lessonIds: string[];
  iconName: string;
  estimatedMinutes: number;
}
