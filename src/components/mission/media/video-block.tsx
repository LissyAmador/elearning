"use client";

import { useEffect, useState } from "react";
import { PlayCircle } from "lucide-react";

interface VideoBlockProps {
  src: string;
  title: string;
  description?: string;
  poster?: string;
  captionsSrc?: string;
}

export function VideoBlock({
  src,
  title,
  description,
  poster,
  captionsSrc,
}: VideoBlockProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(src, { method: "HEAD" })
      .then((response) => {
        if (!cancelled && !response.ok) {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <figure className="card overflow-hidden">
      <div className="relative aspect-video bg-page-background-alt">
        {failed ? (
          <div className="absolute inset-0 grid place-items-center bg-accent-soft p-6 text-center">
            <div>
              <PlayCircle
                aria-hidden="true"
                className="mx-auto size-12 text-primary"
              />
              <p className="mt-4 text-sm font-semibold text-text-primary">
                {title}
              </p>
              <p className="mt-2 text-sm text-text-muted">
                Video demostrativo pendiente de sustituir.
              </p>
            </div>
          </div>
        ) : (
          <video
            className="h-full w-full object-cover"
            controls
            preload="metadata"
            poster={poster}
            title={title}
            onError={() => setFailed(true)}
          >
            <source src={src} type="video/mp4" />
            {captionsSrc ? (
              <track
                kind="captions"
                srcLang="es"
                label="Español"
                src={captionsSrc}
                default
              />
            ) : null}
            Tu navegador no soporta la reproducción de video.
          </video>
        )}
      </div>
      <figcaption className="space-y-2 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
        {description ? (
          <p className="text-sm leading-6 text-text-secondary">{description}</p>
        ) : null}
        {failed ? (
          <p className="text-xs text-text-muted">
            Video demostrativo pendiente de sustituir.
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
