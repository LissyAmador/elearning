"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionLayout } from "@/components/mission/mission-layout";
import { ChallengeScreen } from "@/components/mission/novatech/purpose/challenge-screen";
import { ImpactScreen } from "@/components/mission/novatech/purpose/impact-screen";
import { MatchingScreen } from "@/components/mission/novatech/purpose/matching-screen";
import { PurposeAssessmentScreen } from "@/components/mission/novatech/purpose/purpose-assessment-screen";
import { PurposeOpeningScreen } from "@/components/mission/novatech/purpose/purpose-opening-screen";
import { ReflectionScreen } from "@/components/mission/novatech/purpose/reflection-screen";
import { ResponseScreen } from "@/components/mission/novatech/purpose/response-screen";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechPurposeMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

function PurposeMissionExperience({
  course,
  mission,
}: NovaTechPurposeMissionProps) {
  const router = useRouter();
  const { progress, completeMission, setMissionStep, statusFor } =
    useProgress();
  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [matchingDone, setMatchingDone] = useState(initialStep > 6);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string>();
  const missionIndex = course.missions.findIndex(
    (item) => item.id === mission.id,
  );
  const nextMission = course.missions[missionIndex + 1];

  const goToStep = (nextStep: number) => {
    const safeStep = Math.min(Math.max(nextStep, 1), TOTAL_STEPS);
    setMissionStep(mission.id, safeStep);
    setStep(safeStep);
  };

  const handleComplete = () => {
    setSaving(true);
    setSaveError(undefined);

    if (!completeMission(mission.id)) {
      setSaving(false);
      setSaveError(
        "No pudimos guardar el progreso. Revisa el almacenamiento del navegador e inténtalo nuevamente.",
      );
      return;
    }

    if (nextMission) {
      router.push(`/cursos/${course.slug}/mision/${nextMission.slug}`);
    } else {
      router.push(`/cursos/${course.slug}`);
    }
    router.refresh();
  };

  const screens: Record<number, ReactNode> = {
    1: <PurposeOpeningScreen />,
    2: <ResponseScreen />,
    3: <ImpactScreen />,
    4: <ChallengeScreen />,
    5: <ReflectionScreen />,
    6: <MatchingScreen onComplete={() => setMatchingDone(true)} />,
    7: (
      <PurposeAssessmentScreen
        onComplete={handleComplete}
        busy={saving}
        error={saveError}
      />
    ),
  };

  return (
    <MissionLayout
      missionNumber={missionIndex + 1}
      step={step}
      totalSteps={TOTAL_STEPS}
      theme={course.theme}
      onPrevious={() => goToStep(step - 1)}
      onNext={() => goToStep(step + 1)}
      previousDisabled={step === 1}
      nextDisabled={step === 6 && !matchingDone}
      nextLabel={step === 1 ? "Comenzar" : "Siguiente"}
      showNavigation={step < TOTAL_STEPS}
    >
      {screens[step]}
    </MissionLayout>
  );
}

export function NovaTechPurposeMission(props: NovaTechPurposeMissionProps) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <PurposeMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
