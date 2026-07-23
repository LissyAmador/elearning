"use client";

import { useCallback, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { MissionLayout } from "@/components/mission/mission-layout";
import type { QuizOption } from "@/components/mission/quiz-card";
import { ArrivalScreen } from "@/components/mission/novatech/arrival-screen";
import { CompletionScreen } from "@/components/mission/novatech/completion-screen";
import { ExpectationScreen } from "@/components/mission/novatech/expectation-screen";
import { ExperienceScreen } from "@/components/mission/novatech/experience-screen";
import { JourneyScreen } from "@/components/mission/novatech/journey-screen";
import { QuizScreen } from "@/components/mission/novatech/quiz-screen";
import { WelcomeScreen } from "@/components/mission/novatech/welcome-screen";
import { useLearnerProfile } from "@/hooks/use-learner-profile";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechArrivalMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

export function NovaTechArrivalMission({
  course,
  mission,
}: NovaTechArrivalMissionProps) {
  const router = useRouter();
  const { completeMission } = useProgress();
  const { profile, setLearnerName } = useLearnerProfile(course.id);
  const [step, setStep] = useState(1);
  const [videoEnded, setVideoEnded] = useState(false);
  const [receptionDone, setReceptionDone] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<string>();
  const [quizCorrect, setQuizCorrect] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string>();

  const handleVideoEnded = useCallback(() => {
    setVideoEnded(true);
  }, []);

  const handleQuizAnswer = (option: QuizOption) => {
    setQuizAnswer(option.id);
    setQuizCorrect(option.correct);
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

    router.push(`/cursos/${course.slug}`);
    router.refresh();
  };

  const goNext = () => setStep((current) => Math.min(TOTAL_STEPS, current + 1));
  const goPrevious = () =>
    setStep((current) => Math.max(1, current - 1));

  const screens: Record<number, ReactNode> = {
    1: <ArrivalScreen onStart={goNext} />,
    2: <WelcomeScreen onVideoEnded={handleVideoEnded} />,
    3: <ExperienceScreen />,
    4: (
      <JourneyScreen
        learnerName={profile.learnerName}
        onNameSave={setLearnerName}
        onComplete={() => setReceptionDone(true)}
        completed={receptionDone}
      />
    ),
    5: <ExpectationScreen />,
    6: (
      <QuizScreen selectedId={quizAnswer} onSelect={handleQuizAnswer} />
    ),
    7: (
      <CompletionScreen
        learnerName={profile.learnerName}
        onComplete={handleComplete}
        busy={saving}
        error={saveError}
      />
    ),
  };

  const nextDisabled =
    (step === 2 && !videoEnded) ||
    (step === 4 && !receptionDone) ||
    (step === 6 && !quizCorrect);

  const nextLabel =
    step === 1
      ? "Comenzar experiencia"
      : step === 2
        ? "Continuar"
        : "Siguiente";

  return (
    <MissionLayout
      missionNumber={1}
      step={step}
      totalSteps={TOTAL_STEPS}
      theme={course.theme}
      onPrevious={goPrevious}
      onNext={goNext}
      previousDisabled={step === 1}
      nextDisabled={nextDisabled}
      nextLabel={nextLabel}
      showNavigation={step > 1 && step < TOTAL_STEPS}
    >
      {screens[step]}
    </MissionLayout>
  );
}
