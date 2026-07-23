import { z } from "zod";

import {
  MISSION_ICONS,
  type Course,
  type LearningBlock,
  type Mission,
} from "@/types/learning";

const identifierSchema = z.string().trim().min(1);
const slugSchema = z
  .string()
  .trim()
  .min(1)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "El slug sólo puede contener minúsculas, números y guiones.",
  );

const textBlockSchema = z.object({
  id: identifierSchema,
  type: z.literal("text"),
  heading: z.string().trim().min(1).optional(),
  content: z.string().trim().min(1),
});

const imageBlockSchema = z.object({
  id: identifierSchema,
  type: z.literal("image"),
  src: z.string().trim().startsWith("/"),
  alt: z.string().trim().min(1),
  caption: z.string().trim().min(1).optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const learningBlockSchema: z.ZodType<LearningBlock> =
  z.discriminatedUnion("type", [textBlockSchema, imageBlockSchema]);

export const missionSchema: z.ZodType<Mission> = z.object({
  id: identifierSchema,
  slug: slugSchema,
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  durationMinutes: z.number().int().positive(),
  objective: z.string().trim().min(1),
  status: z.enum(["locked", "available", "in-progress", "completed"]),
  icon: z.enum(MISSION_ICONS),
  blocks: z.array(learningBlockSchema),
});

export const courseSchema: z.ZodType<Course> = z.object({
  id: identifierSchema,
  slug: slugSchema,
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  durationMinutes: z.number().int().positive(),
  competencies: z.array(z.string().trim().min(1)).min(1),
  theme: z.enum(["violet", "blue", "emerald", "amber"]),
  version: z.number().int().positive(),
  missions: z.array(missionSchema).min(1),
});
