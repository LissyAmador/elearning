"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useViewMode } from "@/components/view-mode/view-mode-provider";
import {
  completeMission as markMissionComplete,
  createInitialCourseProgress,
  getCompletedMissionCount,
  getCourseProgressPercentage,
  getMissionStatus,
  reconcileCourseProgress,
  updateMissionStep,
} from "@/lib/progress/course-progress";
import { ProgressStorage } from "@/lib/storage/course-progress-storage";
import type {
  Course,
  CourseProgress,
  MissionStatus,
} from "@/types/learning";

export interface ProgressContextValue {
  course: Course;
  progress: CourseProgress;
  ready: boolean;
  completedMissions: number;
  percentage: number;
  statusFor: (missionId: string) => MissionStatus;
  completeMission: (missionId: string) => boolean;
  setMissionStep: (missionId: string, step: number) => boolean;
  resetProgress: () => boolean;
}

export const ProgressContext = createContext<
  ProgressContextValue | undefined
>(undefined);

interface ProgressProviderProps {
  course: Course;
  children: ReactNode;
}

export function ProgressProvider({
  course,
  children,
}: ProgressProviderProps) {
  const { isDemo } = useViewMode();
  const storage = useMemo(() => new ProgressStorage(course.id), [course.id]);
  const [progress, setProgress] = useState(() =>
    createInitialCourseProgress(course),
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const savedProgress = storage.load();
      const restoredProgress = reconcileCourseProgress(course, savedProgress);

      setProgress(restoredProgress);
      setReady(true);

      if (!savedProgress && !isDemo) {
        storage.save(restoredProgress);
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [course, storage, isDemo]);

  const completeMission = useCallback(
    (missionId: string) => {
      const nextProgress = markMissionComplete(course, progress, missionId);

      if (isDemo) {
        setProgress(nextProgress);
        return true;
      }

      if (!storage.save(nextProgress)) {
        return false;
      }

      setProgress(nextProgress);
      return true;
    },
    [course, progress, storage, isDemo],
  );

  const resetProgress = useCallback(() => {
    if (isDemo) {
      setProgress(createInitialCourseProgress(course));
      return true;
    }

    if (!storage.reset()) {
      return false;
    }

    setProgress(createInitialCourseProgress(course));
    return true;
  }, [course, storage, isDemo]);

  const setMissionStep = useCallback(
    (missionId: string, step: number) => {
      const nextProgress = updateMissionStep(
        course,
        progress,
        missionId,
        step,
      );

      if (isDemo) {
        setProgress(nextProgress);
        return true;
      }

      if (!storage.save(nextProgress)) {
        return false;
      }

      setProgress(nextProgress);
      return true;
    },
    [course, progress, storage, isDemo],
  );

  const statusFor = useCallback(
    (missionId: string) => {
      if (isDemo) {
        return "available";
      }

      const mission = course.missions.find((item) => item.id === missionId);
      return getMissionStatus(
        progress,
        missionId,
        mission?.status ?? "locked",
      );
    },
    [course.missions, progress, isDemo],
  );

  const completedMissions = getCompletedMissionCount(progress);
  const percentage = getCourseProgressPercentage(
    progress,
    course.missions.length,
  );
  const value = useMemo<ProgressContextValue>(
    () => ({
      course,
      progress,
      ready,
      completedMissions,
      percentage,
      statusFor,
      completeMission,
      setMissionStep,
      resetProgress,
    }),
    [
      course,
      progress,
      ready,
      completedMissions,
      percentage,
      statusFor,
      completeMission,
      setMissionStep,
      resetProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}
