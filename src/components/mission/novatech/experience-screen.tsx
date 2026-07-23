"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Volume2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SOFIA_AVATAR = "/media/novatech/sofia/sofia-avatar.png";
const SOFIA_AUDIO = "/media/novatech/sofia/sofia-bienvenida.mp3";
const SOFIA_AUDIO_FALLBACK = "/media/novatech/sofia/sofia-bienvenida.m4a";

const conversationLines = [
  "Hola, soy Sofía.",
  "Hoy seré tu guía durante tu primer día en NovaTech.",
  "No estás aquí solo para leer contenido.",
  "Vas a vivir situaciones reales de incorporación.",
  "Yo estaré cerca: te explicaré, te daré retroalimentación y celebraré tus logros.",
  "¿Listo para cruzar la recepción?",
];

export function ExperienceScreen() {
  const reduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(reduceMotion ? conversationLines.length : 0);
  const [playing, setPlaying] = useState(false);
  const [audioReady, setAudioReady] = useState(false);

  useEffect(() => {
    const audio = document.createElement("audio");
    const primary = document.createElement("source");
    primary.src = SOFIA_AUDIO;
    primary.type = "audio/mp4";
    const fallback = document.createElement("source");
    fallback.src = SOFIA_AUDIO_FALLBACK;
    fallback.type = "audio/mp4";
    audio.appendChild(primary);
    audio.appendChild(fallback);
    audio.preload = "auto";

    const handleEnded = () => setPlaying(false);
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleCanPlay = () => setAudioReady(true);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.load();
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    if (visibleCount >= conversationLines.length) {
      return;
    }

    const delay = visibleCount === 0 ? 400 : 2200;
    const timer = window.setTimeout(() => {
      setVisibleCount((count) => Math.min(count + 1, conversationLines.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reduceMotion, visibleCount]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (playing) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
      if (visibleCount === 0) {
        setVisibleCount(1);
      }
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-full bg-accent-glow blur-2xl"
        />
        <div className="relative overflow-hidden rounded-[2rem] border border-accent-border bg-surface shadow-elevated">
          <Image
            src={SOFIA_AVATAR}
            alt="Sofía, guía de onboarding de NovaTech"
            width={640}
            height={800}
            className="aspect-[4/5] w-full object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hero-background/90 via-hero-background/40 to-transparent px-5 pb-5 pt-16">
            <p className="text-sm font-semibold text-hero-text">Sofía</p>
            <p className="text-xs text-hero-text-secondary">
              Guía de tu primer día
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-6">
        <div>
          <p className="text-eyebrow">08:10 · Conoce a tu guía</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
            Sofía te acompaña
          </h1>
          <p className="mt-4 max-w-xl text-text-secondary">
            Escúchala. Ella te orientará en cada decisión de hoy.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAudio}
          disabled={!audioReady && !playing}
          className="button-primary inline-flex min-h-12 items-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:cursor-wait"
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-4" />
          ) : (
            <Play aria-hidden="true" className="size-4" />
          )}
          {playing ? "Pausar audio" : "Escuchar a Sofía"}
          <Volume2 aria-hidden="true" className="size-4 opacity-70" />
        </button>

        <div
          aria-live="polite"
          className="min-h-[18rem] space-y-3 rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-6"
        >
          <AnimatePresence initial={false}>
            {conversationLines.slice(0, visibleCount).map((line, index) => (
              <motion.p
                key={line}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.35 }}
                className={`max-w-xl text-base leading-7 ${
                  index === visibleCount - 1
                    ? "font-medium text-text-primary"
                    : "text-text-secondary"
                }`}
              >
                {line}
              </motion.p>
            ))}
          </AnimatePresence>

          {visibleCount < conversationLines.length ? (
            <p className="text-xs text-text-muted">Sofía está hablando…</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
