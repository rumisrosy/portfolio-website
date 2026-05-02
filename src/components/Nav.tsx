"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-10"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Link
        href="/"
        className="text-sm font-medium tracking-widest uppercase"
        style={{ color: "var(--fg)" }}
      >
        Your Name
      </Link>

      <nav className="flex gap-8">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-sm tracking-wide transition-colors duration-200"
            style={{
              color: pathname.startsWith(href) ? "var(--fg)" : "var(--fg-muted)",
            }}
          >
            {label}
          </Link>
        ))}
      </nav>
    </motion.header>
  );
}
