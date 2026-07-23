import { z } from "zod";

import type { CourseProgress } from "@/types/learning";

const missionProgressSchema = z.object({
  status: z.enum(["locked", "available", "in-progress", "completed"]),
  completedBlockIds: z.array(z.string()),
  currentStep: z.number().int().positive().optional(),
});

export const courseProgressSchema: z.ZodType<CourseProgress> = z.object({
  schemaVersion: z.literal(1),
  courseId: z.string().min(1),
  currentMissionId: z.string().min(1).optional(),
  missions: z.record(z.string(), missionProgressSchema),
  updatedAt: z.string().datetime(),
});
