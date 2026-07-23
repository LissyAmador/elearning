export const MISSION_STATUSES = [
  "locked",
  "available",
  "in-progress",
  "completed",
] as const;

export type MissionStatus = (typeof MISSION_STATUSES)[number];

export const MISSION_ICONS = [
  "sparkles",
  "compass",
  "heart-handshake",
  "users",
  "wrench",
  "shield-check",
  "rocket",
] as const;

export type MissionIcon = (typeof MISSION_ICONS)[number];

interface BaseLearningBlock {
  id: string;
}

export interface TextLearningBlock extends BaseLearningBlock {
  type: "text";
  heading?: string;
  content: string;
}

export interface ImageLearningBlock extends BaseLearningBlock {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export type LearningBlock =
  | TextLearningBlock
  | ImageLearningBlock;

export interface Mission {
  id: string;
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  objective: string;
  status: MissionStatus;
  icon: MissionIcon;
  blocks: LearningBlock[];
}

export type CourseTheme = "violet" | "blue" | "emerald" | "amber";

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  competencies: string[];
  theme: CourseTheme;
  version: number;
  missions: Mission[];
}

export interface MissionProgress {
  status: MissionStatus;
  completedBlockIds: string[];
  currentStep?: number;
}

export interface CourseProgress {
  schemaVersion: number;
  courseId: string;
  currentMissionId?: string;
  missions: Record<string, MissionProgress>;
  updatedAt: string;
}
