"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

const skills = [
  { category: "Design", items: ["Figma", "Prototyping", "Design System", "Motion Design"] },
  { category: "Research", items: ["User Interview", "Usability Test", "Journey Map", "Heuristic Eval"] },
  { category: "Technical", items: ["HTML/CSS", "React (Basic)", "Framer", "Zeplin"] },
];

const experiences = [
  { period: "2023 — Present", role: "Product Designer", company: "회사명" },
  { period: "2021 — 2023", role: "UX/UI Designer", company: "이전 회사명" },
];

export default function AboutPage() {
  return (
    <motion.section
      className="min-h-screen px-6 md:px-10 pt-28 pb-24 max-w-4xl mx-auto"
      variants={stagger}
      initial="hidden"
      animate="show"
    >
      {/* Intro */}
      <motion.div variants={fadeUp} className="mb-20">
        <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--fg-muted)" }}>
          About
        </p>
        <h1 className="text-4xl md:text-5xl font-light leading-snug mb-8" style={{ color: "var(--fg)" }}>
          사용자를 이해하고,<br />
          논리적으로 설계하며,<br />
          아름답게 구현합니다.
        </h1>
        <p className="text-base md:text-lg leading-relaxed max-w-2xl" style={{ color: "var(--fg-muted)" }}>
          저는 [본인 소개를 여기에 작성합니다]. 문제를 정의하고 해결하는 과정에서
          데이터와 직관 사이의 균형을 찾는 것을 즐깁니다. 디자인이 단순한 미학을
          넘어 비즈니스 목표와 사용자 가치를 연결하는 수단이어야 한다고 믿습니다.
        </p>
      </motion.div>

      {/* Experience */}
      <motion.div variants={fadeUp} className="mb-20">
        <p className="text-xs tracking-widest uppercase mb-8" style={{ color: "var(--fg-muted)" }}>
          Experience
        </p>
        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10 py-5"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <span className="text-sm shrink-0 tabular-nums w-36" style={{ color: "var(--fg-muted)" }}>
                {exp.period}
              </span>
              <div>
                <p className="text-base font-medium" style={{ color: "var(--fg)" }}>
                  {exp.role}
                </p>
                <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                  {exp.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Skills */}
      <motion.div variants={fadeUp} className="mb-20">
        <p className="text-xs tracking-widest uppercase mb-8" style={{ color: "var(--fg-muted)" }}>
          Skills
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {skills.map((group) => (
            <div key={group.category}>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--accent)" }}>
                {group.category}
              </p>
              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <li key={skill} className="text-sm" style={{ color: "var(--fg-muted)" }}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Contact */}
      <motion.div
        variants={fadeUp}
        className="pt-12"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <p className="text-xs tracking-widest uppercase mb-8" style={{ color: "var(--fg-muted)" }}>
          Contact
        </p>
        <div className="flex flex-col sm:flex-row gap-8">
          <a
            href="mailto:your@email.com"
            className="text-2xl md:text-3xl font-light transition-colors duration-200 hover:opacity-60"
            style={{ color: "var(--fg)" }}
          >
            your@email.com
          </a>
        </div>
        <div className="flex gap-6 mt-8">
          {[
            { label: "LinkedIn", href: "#" },
            { label: "Behance", href: "#" },
            { label: "Resume ↓", href: "#" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm tracking-wide border-b pb-0.5 transition-colors duration-200 hover:opacity-60"
              style={{ borderColor: "var(--fg-muted)", color: "var(--fg-muted)" }}
            >
              {label}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
