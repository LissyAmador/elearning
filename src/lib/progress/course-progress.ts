import type {
  Course,
  CourseProgress,
  MissionProgress,
  MissionStatus,
} from "@/types/learning";

export function createInitialCourseProgress(course: Course): CourseProgress {
  return {
    schemaVersion: 1,
    courseId: course.id,
    currentMissionId: course.missions[0]?.id,
    missions: Object.fromEntries(
      course.missions.map((mission) => [
        mission.id,
        {
          status: mission.status,
          completedBlockIds: [],
        } satisfies MissionProgress,
      ]),
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function reconcileCourseProgress(
  course: Course,
  savedProgress: CourseProgress | null,
): CourseProgress {
  const initialProgress = createInitialCourseProgress(course);

  if (!savedProgress || savedProgress.courseId !== course.id) {
    return initialProgress;
  }

  return {
    ...savedProgress,
    missions: Object.fromEntries(
      course.missions.map((mission) => [
        mission.id,
        savedProgress.missions[mission.id] ??
          initialProgress.missions[mission.id],
      ]),
    ),
  };
}

export function completeMission(
  course: Course,
  savedProgress: CourseProgress | null,
  missionId: string,
): CourseProgress {
  const progress = reconcileCourseProgress(course, savedProgress);
  const missionIndex = course.missions.findIndex(
    (mission) => mission.id === missionId,
  );
  const nextMission = course.missions[missionIndex + 1];

  if (missionIndex < 0) {
    return progress;
  }

  const missions = {
    ...progress.missions,
    [missionId]: {
      ...progress.missions[missionId],
      status: "completed" as const,
    },
  };

  if (nextMission && missions[nextMission.id]?.status === "locked") {
    missions[nextMission.id] = {
      ...missions[nextMission.id],
      status: "available",
    };
  }

  return {
    ...progress,
    currentMissionId: nextMission?.id ?? missionId,
    missions,
    updatedAt: new Date().toISOString(),
  };
}

export function updateMissionStep(
  course: Course,
  savedProgress: CourseProgress | null,
  missionId: string,
  step: number,
): CourseProgress {
  const progress = reconcileCourseProgress(course, savedProgress);
  const missionProgress = progress.missions[missionId];

  if (!missionProgress) {
    return progress;
  }

  return {
    ...progress,
    currentMissionId: missionId,
    missions: {
      ...progress.missions,
      [missionId]: {
        ...missionProgress,
        status:
          missionProgress.status === "available" && step > 1
            ? "in-progress"
            : missionProgress.status,
        currentStep: Math.max(1, Math.floor(step)),
      },
    },
    updatedAt: new Date().toISOString(),
  };
}

export function getCompletedMissionCount(progress: CourseProgress): number {
  return Object.values(progress.missions).filter(
    (mission) => mission.status === "completed",
  ).length;
}

export function getCourseProgressPercentage(
  progress: CourseProgress,
  totalMissions: number,
): number {
  if (totalMissions <= 0) {
    return 0;
  }

  return Math.round(
    (getCompletedMissionCount(progress) / totalMissions) * 100,
  );
}

export function getMissionStatus(
  progress: CourseProgress,
  missionId: string,
  fallback: MissionStatus,
): MissionStatus {
  return progress.missions[missionId]?.status ?? fallback;
}
