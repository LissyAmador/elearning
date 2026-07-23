"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AlertTriangle, Pause, Play, Sparkles, UserRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export type SofiaMood =
  | "welcome"
  | "explain"
  | "alert"
  | "encourage"
  | "reflect"
  | "celebrate";

interface SofiaGuideProps {
  message: string;
  mood?: SofiaMood;
  avatarSrc?: string;
  audioSrc?: string;
  position?: "inline" | "aside" | "corner";
  compact?: boolean;
  autoPlayAudio?: boolean;
}

const moodMeta: Record<
  SofiaMood,
  { label: string; icon: typeof Sparkles; accent: string }
> = {
  welcome: {
    label: "Bienvenida",
    icon: Sparkles,
    accent: "border-accent-border bg-accent-soft",
  },
  explain: {
    label: "Explicación",
    icon: UserRound,
    accent: "border-accent-border bg-surface",
  },
  alert: {
    label: "Atención",
    icon: AlertTriangle,
    accent: "border-incorrect-border bg-incorrect-surface",
  },
  encourage: {
    label: "Ánimo",
    icon: Sparkles,
    accent: "border-completed-border bg-completed-surface",
  },
  reflect: {
    label: "Reflexión",
    icon: UserRound,
    accent: "border-selected-border bg-selected-surface",
  },
  celebrate: {
    label: "Logro",
    icon: Sparkles,
    accent: "border-completed-border bg-completed-surface",
  },
};

const audioAvailability = new Map<string, boolean>();

export function SofiaGuide({
  message,
  mood = "explain",
  avatarSrc = "/media/novatech/sofia/sofia-avatar.png",
  audioSrc,
  position = "inline",
  compact = false,
  autoPlayAudio = false,
}: SofiaGuideProps) {
  void autoPlayAudio;
  const reduceMotion = useReducedMotion();
  const labelId = useId();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [verifiedSrc, setVerifiedSrc] = useState<string>();
  const [audioExists, setAudioExists] = useState(false);
  const [playing, setPlaying] = useState(false);
  const meta = moodMeta[mood];
  const MoodIcon = meta.icon;
  const audioReady = Boolean(audioSrc && verifiedSrc === audioSrc && audioExists);

  useEffect(() => {
    if (!audioSrc) {
      return;
    }

    const cached = audioAvailability.get(audioSrc);
    if (cached !== undefined) {
      const frame = requestAnimationFrame(() => {
        setVerifiedSrc(audioSrc);
        setAudioExists(cached);
      });
      return () => cancelAnimationFrame(frame);
    }

    let cancelled = false;
    fetch(audioSrc, { method: "HEAD" })
      .then((response) => {
        const ok = response.ok;
        audioAvailability.set(audioSrc, ok);
        if (!cancelled) {
          setVerifiedSrc(audioSrc);
          setAudioExists(ok);
        }
      })
      .catch(() => {
        audioAvailability.set(audioSrc, false);
        if (!cancelled) {
          setVerifiedSrc(audioSrc);
          setAudioExists(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [audioSrc]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggleAudio = async () => {
    if (!audioSrc || !audioReady) {
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(audioSrc);
      audioRef.current.addEventListener("ended", () => setPlaying(false));
      audioRef.current.addEventListener("pause", () => setPlaying(false));
      audioRef.current.addEventListener("play", () => setPlaying(true));
    }

    if (playing) {
      audioRef.current.pause();
      return;
    }

    try {
      await audioRef.current.play();
    } catch {
      setPlaying(false);
      setAudioExists(false);
      audioAvailability.set(audioSrc, false);
    }
  };

  const positionClass =
    position === "aside"
      ? "lg:sticky lg:top-6"
      : position === "corner"
        ? "lg:max-w-sm"
        : "";

  return (
    <motion.aside
      aria-labelledby={labelId}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
      className={`card flex gap-4 border-primary/15 p-4 shadow-surface sm:p-5 ${
        compact ? "items-center" : "items-start"
      } ${positionClass}`}
    >
      <div
        className={`relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border-2 sm:size-16 ${meta.accent}`}
      >
        {avatarFailed ? (
          <UserRound aria-hidden="true" className="size-7 text-primary" />
        ) : (
          <Image
            src={avatarSrc}
            alt=""
            width={64}
            height={64}
            className="size-full object-cover"
            onError={() => setAvatarFailed(true)}
            unoptimized
          />
        )}
        <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border border-border bg-surface text-primary shadow-surface">
          <MoodIcon aria-hidden="true" className="size-3.5" />
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id={labelId} className="text-sm font-semibold text-primary">
            Sofía
          </h2>
          <span className="rounded-full bg-page-background-alt px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-text-muted">
            {meta.label}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-text-muted">Guía de tu primer día</p>
        <blockquote className="mt-3 text-sm leading-6 text-text-secondary">
          “{message}”
        </blockquote>

        {audioReady && audioSrc ? (
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={
              playing
                ? "Pausar mensaje de audio de Sofía"
                : "Reproducir mensaje de audio de Sofía"
            }
            className="button-primary mt-4 inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-3.5" />
            ) : (
              <Play aria-hidden="true" className="size-3.5" />
            )}
            {playing ? "Pausar" : "Escuchar"}
          </button>
        ) : null}
      </div>
    </motion.aside>
  );
}
