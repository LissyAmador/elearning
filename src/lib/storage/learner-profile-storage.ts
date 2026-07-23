import { z } from "zod";

import { createVersionedLocalStorageAdapter } from "@/lib/storage/versioned-local-storage";

export type CompetencyLevel = "en-desarrollo" | "aplicado" | "consolidado";

export interface ReflectionAnswers {
  feeling: string;
  learned: string;
  different: string;
}

export interface LearnerProfile {
  learnerName: string;
  reflectionChoices: string[];
  reflectionAnswers: ReflectionAnswers;
  competencyLevels: Record<string, CompetencyLevel>;
  completedAt?: string;
}

const competencyLevelSchema = z.enum([
  "en-desarrollo",
  "aplicado",
  "consolidado",
]);

const reflectionAnswersSchema = z.object({
  feeling: z.string().default(""),
  learned: z.string().default(""),
  different: z.string().default(""),
});

const learnerProfileSchema = z.object({
  learnerName: z.string().default(""),
  reflectionChoices: z.array(z.string()).default([]),
  reflectionAnswers: reflectionAnswersSchema.default({
    feeling: "",
    learned: "",
    different: "",
  }),
  competencyLevels: z
    .record(z.string(), competencyLevelSchema)
    .default({}),
  completedAt: z.string().datetime().optional(),
});

const emptyProfile: LearnerProfile = {
  learnerName: "",
  reflectionChoices: [],
  reflectionAnswers: {
    feeling: "",
    learned: "",
    different: "",
  },
  competencyLevels: {},
};

export function getLearnerProfileStorage(courseId: string) {
  return createVersionedLocalStorageAdapter<LearnerProfile>({
    key: `learner:${courseId}`,
    version: 1,
    deserialize: (value) => {
      const parsed = learnerProfileSchema.safeParse(value);
      if (!parsed.success) {
        return null;
      }

      return {
        ...emptyProfile,
        ...parsed.data,
        reflectionAnswers: {
          ...emptyProfile.reflectionAnswers,
          ...parsed.data.reflectionAnswers,
        },
      };
    },
  });
}

export { emptyProfile };
