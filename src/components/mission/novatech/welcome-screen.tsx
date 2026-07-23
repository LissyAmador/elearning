"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface WelcomeScreenProps {
  onVideoEnded: () => void;
}

export function WelcomeScreen({ onVideoEnded }: WelcomeScreenProps) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (ended) {
      onVideoEnded();
    }
  }, [ended, onVideoEnded]);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    try {
      await video.play();
      setStarted(true);
    } catch {
      setStarted(true);
    }
  };

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:05 · Bienvenida</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Mira cómo te reciben en NovaTech
        </h1>
        <p className="mt-4 text-base leading-7 text-text-secondary sm:text-lg">
          Antes de cruzar la recepción, observa el mensaje de bienvenida que
          cada nuevo colaborador recibe en su primer día.
        </p>
      </div>

      <figure className="overflow-hidden rounded-ui-xl border border-border bg-hero-background shadow-elevated">
        <div className="relative aspect-video bg-hero-background">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={started}
            preload="metadata"
            playsInline
            title="Bienvenida a NovaTech"
            onEnded={() => setEnded(true)}
            onPlay={() => setStarted(true)}
          >
            <source
              src="/media/novatech/bienvenida-novatech.mp4"
              type="video/mp4"
            />
            Tu navegador no soporta la reproducción de video.
          </video>

          <AnimatePresence>
            {!started ? (
              <motion.button
                type="button"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                onClick={handlePlay}
                className="absolute inset-0 grid place-items-center bg-gradient-to-t from-hero-background/90 via-hero-background/45 to-hero-background/20"
                aria-label="Reproducir video de bienvenida"
              >
                <span className="flex flex-col items-center gap-4 px-6 text-center">
                  <span className="grid size-20 place-items-center rounded-full border border-hero-border bg-hero-surface shadow-elevated backdrop-blur-sm transition-transform hover:scale-105">
                    <Play
                      aria-hidden="true"
                      className="ml-1 size-8 text-hero-text"
                      fill="currentColor"
                    />
                  </span>
                  <span className="max-w-xs">
                    <span className="block text-lg font-semibold text-hero-text">
                      Bienvenida a NovaTech
                    </span>
                    <span className="mt-1 block text-sm text-hero-text-secondary">
                      Pulsa para comenzar el video
                    </span>
                  </span>
                </span>
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>

        <figcaption className="border-t border-hero-border px-5 py-4 sm:px-6">
          <p className="text-sm text-hero-text-secondary">
            {ended
              ? "Video completado. Ya puedes continuar tu llegada."
              : started
                ? "Cuando termine el video, se habilitará el botón Continuar."
                : "Una bienvenida breve para situarte en el edificio."}
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
