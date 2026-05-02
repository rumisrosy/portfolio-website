"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { fadeUp, stagger as container } from "@/lib/motion";

const item = fadeUp;

export default function Home() {
  const featured = projects.slice(0, 2);

  return (
    <section className="min-h-screen flex flex-col justify-between px-6 md:px-10 pt-32 pb-16">
      {/* Hero headline */}
      <motion.div
        className="max-w-4xl"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          className="text-sm tracking-widest uppercase mb-6"
          style={{ color: "var(--fg-muted)" }}
          variants={item}
        >
          Designer / Builder
        </motion.p>
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-tight"
          style={{ color: "var(--fg)" }}
          variants={item}
        >
          사용자 경험과<br />
          기술적 감각의<br />
          <span style={{ color: "var(--accent)" }}>교차점</span>
        </motion.h1>
        <motion.div className="mt-10 flex gap-6 items-center" variants={item}>
          <Link
            href="/work"
            className="text-sm tracking-wide border-b pb-0.5 transition-colors duration-200"
            style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
          >
            Work 보기 →
          </Link>
          <Link
            href="/about"
            className="text-sm tracking-wide"
            style={{ color: "var(--fg-muted)" }}
          >
            About
          </Link>
        </motion.div>
      </motion.div>

      {/* Featured projects preview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {featured.map((p) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="group relative overflow-hidden rounded-sm aspect-video block"
            style={{ background: "var(--border)" }}
          >
            <div
              className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)" }}
            >
              <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--accent)" }}>
                {p.tags[0]}
              </p>
              <h2 className="text-lg font-medium" style={{ color: "var(--fg)" }}>
                {p.title}
              </h2>
              <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>
                {p.summary}
              </p>
            </div>
            {/* placeholder until real images are added */}
            <div className="w-full h-full" style={{ background: "var(--border)" }} />
          </Link>
        ))}
      </motion.div>

      {/* Footer row */}
      <motion.div
        className="flex justify-between items-end mt-16 pt-6"
        style={{ borderTop: "1px solid var(--border)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
          © {new Date().getFullYear()}
        </p>
        <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
          Seoul, Korea
        </p>
      </motion.div>
    </section>
  );
}
