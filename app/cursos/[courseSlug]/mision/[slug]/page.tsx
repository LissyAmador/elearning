import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlockRenderer } from "@/components/course/block-renderer";
import { MissionHero } from "@/components/course/mission-hero";
import { Navigation } from "@/components/layout/navigation";
import { NovaTechArrivalMission } from "@/components/mission/novatech/novatech-arrival-mission";
import { NovaTechCultureMission } from "@/components/mission/novatech/culture/novatech-culture-mission";
import { NovaTechCrewMission } from "@/components/mission/novatech/crew/novatech-crew-mission";
import { NovaTechFinaleMission } from "@/components/mission/novatech/finale/novatech-finale-mission";
import { NovaTechPurposeMission } from "@/components/mission/novatech/purpose/novatech-purpose-mission";
import { NovaTechSecurityMission } from "@/components/mission/novatech/security/novatech-security-mission";
import { NovaTechToolsMission } from "@/components/mission/novatech/tools/novatech-tools-mission";
import { CourseProgress } from "@/components/progress/course-progress";
import {
  getCourseBySlug,
  getCourses,
  getMissionBySlug,
} from "@/content/registry";

interface MissionPageProps {
  params: Promise<{ courseSlug: string; slug: string }>;
}

export function generateStaticParams() {
  return getCourses().flatMap((course) =>
    course.missions.map((mission) => ({
      courseSlug: course.slug,
      slug: mission.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: MissionPageProps): Promise<Metadata> {
  const { courseSlug, slug } = await params;
  const course = getCourseBySlug(courseSlug);
  const mission = course ? getMissionBySlug(course, slug) : undefined;

  if (!course || !mission) {
    return {};
  }

  return {
    title: `${mission.title} | ${course.title}`,
    description: mission.description,
  };
}

export default async function MissionPage({ params }: MissionPageProps) {
  const { courseSlug, slug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  const mission = getMissionBySlug(course, slug);

  if (!mission) {
    notFound();
  }

  if (course.slug === "novatech" && mission.slug === "bienvenida") {
    return <NovaTechArrivalMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "proposito") {
    return <NovaTechPurposeMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "cultura") {
    return <NovaTechCultureMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "tripulacion") {
    return <NovaTechCrewMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "herramientas") {
    return <NovaTechToolsMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "seguridad") {
    return <NovaTechSecurityMission course={course} mission={mission} />;
  }

  if (course.slug === "novatech" && mission.slug === "primera-mision") {
    return <NovaTechFinaleMission course={course} mission={mission} />;
  }

  const missionIndex = course.missions.findIndex(
    (item) => item.id === mission.id,
  );
  const previousMission = course.missions[missionIndex - 1];
  const nextMission = course.missions[missionIndex + 1];
  const missionBasePath = `/cursos/${course.slug}/mision`;
  const courseHref = `/cursos/${course.slug}`;

  return (
    <main id="main-content">
      <MissionHero
        courseTitle={course.title}
        courseHref={courseHref}
        mission={mission}
        missionNumber={missionIndex + 1}
        missionCount={course.missions.length}
        theme={course.theme}
      />

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-10">
        <div>
          <section
            aria-label="Contenido de la misión"
            className="card min-h-72 p-6 sm:p-10"
          >
            {mission.blocks.length > 0 ? (
              <div className="space-y-10">
                {mission.blocks.map((block) => (
                  <BlockRenderer key={block.id} block={block} />
                ))}
              </div>
            ) : (
              <div className="grid min-h-52 place-items-center text-center">
                <div className="max-w-md">
                  <p className="text-eyebrow text-text-muted">
                    Estructura preparada
                  </p>
                  <p className="mt-3 leading-7 text-text-secondary">
                    El contenido de esta misión se incorporará en la siguiente
                    etapa.
                  </p>
                </div>
              </div>
            )}
          </section>

          <div className="mt-8">
            <Navigation
              courseHref={courseHref}
              previous={
                previousMission
                  ? {
                      href: `${missionBasePath}/${previousMission.slug}`,
                      label: previousMission.title,
                    }
                  : undefined
              }
              next={
                nextMission
                  ? {
                      href: `${missionBasePath}/${nextMission.slug}`,
                      label: nextMission.title,
                    }
                  : undefined
              }
            />
          </div>
        </div>

        <aside className="card h-fit p-5 lg:sticky lg:top-6">
          <CourseProgress label="Avance del recorrido" />
        </aside>
      </div>
    </main>
  );
}
