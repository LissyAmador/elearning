"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

import {
  emptyProfile,
  getLearnerProfileStorage,
  type CompetencyLevel,
  type LearnerProfile,
  type ReflectionAnswers,
} from "@/lib/storage/learner-profile-storage";

const profileSnapshotCache = new Map<
  string,
  { serialized: string; profile: LearnerProfile }
>();

function subscribeToStorage(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("edukids-learner-profile", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("edukids-learner-profile", handler);
  };
}

function readProfile(courseId: string): LearnerProfile {
  if (typeof window === "undefined") {
    return emptyProfile;
  }

  const next = getLearnerProfileStorage(courseId).load() ?? emptyProfile;
  const serialized = JSON.stringify(next);
  const cached = profileSnapshotCache.get(courseId);

  if (cached && cached.serialized === serialized) {
    return cached.profile;
  }

  profileSnapshotCache.set(courseId, { serialized, profile: next });
  return next;
}

function emitProfileChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("edukids-learner-profile"));
  }
}

export function useLearnerProfile(courseId: string) {
  const getSnapshot = useCallback(() => readProfile(courseId), [courseId]);
  const getServerSnapshot = useCallback(() => emptyProfile, []);

  const profile = useSyncExternalStore(
    subscribeToStorage,
    getSnapshot,
    getServerSnapshot,
  );
  const [ready] = useState(() => typeof window !== "undefined");

  const saveProfile = useCallback(
    (updater: (current: LearnerProfile) => LearnerProfile) => {
      const storage = getLearnerProfileStorage(courseId);
      const current = storage.load() ?? emptyProfile;
      const next = updater(current);
      const saved = storage.save(next);
      if (saved) {
        profileSnapshotCache.delete(courseId);
        emitProfileChange();
      }
      return saved;
    },
    [courseId],
  );

  const setLearnerName = useCallback(
    (learnerName: string) =>
      saveProfile((current) => ({
        ...current,
        learnerName: learnerName.trim(),
      })),
    [saveProfile],
  );

  const setReflectionChoices = useCallback(
    (reflectionChoices: string[]) =>
      saveProfile((current) => ({
        ...current,
        reflectionChoices,
      })),
    [saveProfile],
  );

  const setReflectionAnswers = useCallback(
    (reflectionAnswers: ReflectionAnswers) =>
      saveProfile((current) => ({
        ...current,
        reflectionAnswers,
      })),
    [saveProfile],
  );

  const setCompetencyLevels = useCallback(
    (competencyLevels: Record<string, CompetencyLevel>) =>
      saveProfile((current) => ({
        ...current,
        competencyLevels,
      })),
    [saveProfile],
  );

  const markCourseCompleted = useCallback(
    () =>
      saveProfile((current) => ({
        ...current,
        completedAt: current.completedAt ?? new Date().toISOString(),
      })),
    [saveProfile],
  );

  return {
    profile,
    ready,
    setLearnerName,
    setReflectionChoices,
    setReflectionAnswers,
    setCompetencyLevels,
    markCourseCompleted,
  };
}
