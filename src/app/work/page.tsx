"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { stagger as container, itemFade as item } from "@/lib/motion";

export default function WorkPage() {
  return (
    <section className="min-h-screen px-6 md:px-10 pt-28 pb-20">
      {/* Header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--fg-muted)" }}>
          Selected Works
        </p>
        <h1 className="text-3xl md:text-4xl font-light" style={{ color: "var(--fg)" }}>
          {projects.length}개의 프로젝트
        </h1>
      </motion.div>

      {/* Asymmetric grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {projects.map((project, i) => {
          /*
           * Asymmetric layout pattern (repeats every 4):
           * 0: wide (8 cols)   1: normal (4 cols)
           * 2: normal (4 cols) 3: wide (8 cols)
           */
          const pattern = i % 4;
          let colSpan = "md:col-span-6";
          if (project.size === "wide") {
            colSpan = pattern <= 1 ? "md:col-span-8" : "md:col-span-8";
          } else {
            colSpan = pattern <= 1 ? "md:col-span-4" : "md:col-span-4";
          }

          return (
            <motion.div key={project.slug} className={colSpan} variants={item}>
              <ProjectCard project={project} />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
