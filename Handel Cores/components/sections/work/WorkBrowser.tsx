"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { ProjectSummary, ProjectArm } from "@/lib/payload";

type Filter = "All" | ProjectArm;
const FILTERS: Filter[] = ["All", "Core Studios", "Core Labs"];

export function WorkBrowser({ projects }: { projects: ProjectSummary[] }) {
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.arm === active),
    [active, projects]
  );

  return (
    <>
      <div className="sticky top-16 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex overflow-x-auto gap-2">
            {FILTERS.map((f) => {
              const isActive = f === active;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors cursor-pointer",
                    isActive
                      ? "bg-navy text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                  aria-pressed={isActive}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {visible.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visible.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyState() {
  return (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="text-xs font-medium text-blue uppercase tracking-[0.1em]">
        Coming soon
      </div>
      <h2 className="mt-4 text-h3 text-black">
        Case studies are being documented.
      </h2>
      <p className="mt-3 text-base text-body">
        We&apos;re writing up the projects that built Handel Cores into
        what it is. They&apos;ll land here as each one is ready.
      </p>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group rounded-2xl overflow-hidden border border-gray-100 hover:border-navy/20 hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[16/9] bg-navy overflow-hidden">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-xl font-medium">
              {project.name}
            </span>
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all"
        />
      </div>

      <div className="p-6 bg-white flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-3">
          <Badge text={project.arm} variant="lblue" />
          <StatusDot status={project.status} />
        </div>

        <div className="text-[18px] font-medium text-black mt-3">
          {project.name}
        </div>
        <p className="text-sm text-body mt-2 line-clamp-2">
          {project.description}
        </p>

        {project.tech.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs bg-lblue text-navy px-2 py-0.5 rounded"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}

function StatusDot({ status }: { status: ProjectSummary["status"] }) {
  const color =
    status === "Live"
      ? "bg-green-400"
      : status === "Building"
      ? "bg-blue animate-pulse"
      : "bg-gray-400";
  return (
    <span
      className="inline-flex items-center gap-2 text-xs text-body"
      title={status}
    >
      <span className={cn("h-2 w-2 rounded-full", color)} aria-hidden />
      {status}
    </span>
  );
}
