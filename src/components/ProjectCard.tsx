"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";
import VideoPlayer from "./VideoPlayer";

export default function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block overflow-hidden rounded-sm"
      style={{ background: "var(--border)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Media layer */}
      <div className="w-full aspect-[4/3] overflow-hidden">
        {project.videoUrl ? (
          <VideoPlayer
            src={project.videoUrl}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
            style={{ background: "#1a1a1a" }}
          />
        )}
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute inset-0 flex flex-col justify-end p-6"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.p
              className="text-xs tracking-widest uppercase mb-2"
              style={{ color: "var(--accent)" }}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.3 }}
            >
              {project.role} · {project.year}
            </motion.p>
            <motion.h3
              className="text-xl font-medium"
              style={{ color: "var(--fg)" }}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08, duration: 0.3 }}
            >
              {project.title}
            </motion.h3>
            <motion.p
              className="text-sm mt-2 leading-relaxed"
              style={{ color: "var(--fg-muted)" }}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.11, duration: 0.3 }}
            >
              {project.summary}
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-2 mt-3"
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.14, duration: 0.3 }}
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full border"
                  style={{
                    borderColor: "rgba(200,184,154,0.3)",
                    color: "var(--accent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Link>
  );
}
