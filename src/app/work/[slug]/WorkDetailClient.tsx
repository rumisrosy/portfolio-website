"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/data/projects";
import VideoPlayer from "@/components/VideoPlayer";
import { fadeUp, stagger } from "@/lib/motion";

export default function WorkDetailClient({ project }: { project: Project }) {
  return (
    <motion.article
      className="min-h-screen px-6 md:px-10 pt-28 pb-24 max-w-5xl mx-auto"
      variants={stagger}
      initial="hidden"
      animate="show"
    >
      {/* Back */}
      <motion.div variants={fadeUp} className="mb-12">
        <Link
          href="/work"
          className="text-xs tracking-widest uppercase transition-colors duration-200"
          style={{ color: "var(--fg-muted)" }}
        >
          ← Work
        </Link>
      </motion.div>

      {/* Title block */}
      <motion.div variants={fadeUp} className="mb-14">
        <div className="flex flex-wrap gap-3 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 border rounded-full"
              style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl md:text-5xl font-light leading-tight mb-4" style={{ color: "var(--fg)" }}>
          {project.title}
        </h1>
        <div className="flex gap-6 text-sm" style={{ color: "var(--fg-muted)" }}>
          <span>{project.role}</span>
          <span>{project.year}</span>
        </div>
      </motion.div>

      {/* Hero media */}
      <motion.div
        variants={fadeUp}
        className="w-full aspect-video overflow-hidden rounded-sm mb-20"
        style={{ background: "var(--border)" }}
      >
        {project.videoUrl ? (
          <VideoPlayer src={project.videoUrl} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full" style={{ background: "#1a1a1a" }} />
        )}
      </motion.div>

      {/* Context */}
      <motion.section variants={fadeUp} className="mb-16">
        <SectionLabel>Context</SectionLabel>
        <p className="text-lg md:text-xl leading-relaxed font-light" style={{ color: "var(--fg)" }}>
          {project.context}
        </p>
      </motion.section>

      {/* Divider */}
      <Divider />

      {/* Process */}
      <motion.section variants={fadeUp} className="mb-16">
        <SectionLabel>Process</SectionLabel>
        <ol className="space-y-6">
          {project.process.map((step, i) => (
            <li key={i} className="flex gap-6">
              <span
                className="text-xs pt-1 tabular-nums shrink-0"
                style={{ color: "var(--fg-muted)" }}
              >
                0{i + 1}
              </span>
              <p className="text-base leading-relaxed" style={{ color: "var(--fg)" }}>
                {step}
              </p>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* Divider */}
      <Divider />

      {/* Result */}
      <motion.section variants={fadeUp} className="mb-16">
        <SectionLabel>Result</SectionLabel>
        <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--fg)" }}>
          {project.result}
        </p>
        {project.metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m}
                className="px-6 py-5 rounded-sm"
                style={{ background: "var(--border)" }}
              >
                <p className="text-xl font-medium" style={{ color: "var(--accent)" }}>
                  {m}
                </p>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Images */}
      {project.images.length > 0 && (
        <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
          {project.images.map((src, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-sm aspect-video ${i === 0 ? "md:col-span-2" : ""}`}
              style={{ background: "#1a1a1a" }}
            />
          ))}
        </motion.div>
      )}

      {/* Nav to next project */}
      <motion.div
        variants={fadeUp}
        className="flex justify-end pt-10"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <Link
          href="/work"
          className="text-sm tracking-wide transition-colors duration-200"
          style={{ color: "var(--fg-muted)" }}
        >
          모든 프로젝트 보기 →
        </Link>
      </motion.div>
    </motion.article>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--fg-muted)" }}>
      {children}
    </p>
  );
}

function Divider() {
  return (
    <div className="mb-16" style={{ borderTop: "1px solid var(--border)" }} />
  );
}
