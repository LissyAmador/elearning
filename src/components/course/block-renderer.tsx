import Image from "next/image";

import type { LearningBlock } from "@/types/learning";

interface BlockRendererProps {
  block: LearningBlock;
}

function assertNever(block: never): never {
  throw new Error(`Tipo de bloque no soportado: ${JSON.stringify(block)}`);
}

export function BlockRenderer({ block }: BlockRendererProps) {
  switch (block.type) {
    case "text":
      return (
        <section className="space-y-3">
          {block.heading ? (
            <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
              {block.heading}
            </h2>
          ) : null}
          <p className="whitespace-pre-line text-base leading-8 text-text-secondary">
            {block.content}
          </p>
        </section>
      );

    case "image":
      return (
        <figure className="space-y-2">
          <Image
            alt={block.alt}
            className="h-auto w-full rounded-xl object-cover"
            height={block.height}
            sizes="(min-width: 1024px) 768px, 100vw"
            src={block.src}
            width={block.width}
          />
          {block.caption ? (
            <figcaption className="text-sm text-text-muted">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );

    default:
      return assertNever(block);
  }
}
