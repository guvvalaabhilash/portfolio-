"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    technologies: string[];
    challenges: string;
    solutions: string;
    future: string;
    github: string;
    live: string;
  };
  delay: number;
}

export function HolographicProjectCard({ project, delay }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative"
    >
      <motion.div
        animate={{
          y: isHovered ? -12 : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        style={{
          rotateX: isHovered ? mousePosition.y * 8 : 0,
          rotateY: isHovered ? mousePosition.x * -8 : 0,
        }}
        className="glass-card relative overflow-hidden rounded-4xl border border-white/10 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-sky-400/50 hover:shadow-[0_40px_120px_-30px_rgba(59,130,246,0.25)]"
      >
        {/* Holographic Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 30}% ${50 + mousePosition.y * 30}%, rgba(59,130,246,0.15), transparent 50%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-3xl bg-slate-900/75 px-3 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">
              Project
            </span>
            <motion.span
              animate={{ opacity: isHovered ? 1 : 0.5 }}
              className="rounded-3xl bg-slate-900/90 px-3 py-2 text-xs uppercase tracking-[0.35em] text-sky-400"
            >
              Live
            </motion.span>
          </div>

          <h3 className="text-xl font-semibold text-white">{project.title}</h3>

          <div className="h-20 rounded-[28px] bg-linear-to-br from-slate-950 to-slate-900 p-5 shadow-inner shadow-slate-950/40">
            <p className="text-sm leading-6 text-slate-400">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.08 }}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-sky-300 transition hover:border-sky-400/40 hover:bg-sky-400/10"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <motion.div
            animate={{ opacity: isHovered ? 1 : 0.6 }}
            className="space-y-2 rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-xs text-slate-400 transition duration-300"
          >
            <p>
              <span className="font-semibold text-white">Challenges:</span> {project.challenges}
            </p>
            <p>
              <span className="font-semibold text-white">Solutions:</span> {project.solutions}
            </p>
            <p>
              <span className="font-semibold text-white">Future:</span> {project.future}
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-3 pt-2">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, x: 4 }}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <GitBranch size={16} /> GitHub
            </motion.a>
            <motion.a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, x: 4 }}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <ArrowRight size={16} /> Live Demo
            </motion.a>
          </div>
        </div>

        {/* Animated Border Glow */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-4xl border-2 border-transparent"
          animate={{
            boxShadow: isHovered
              ? "inset 0 0 40px rgba(59,130,246,0.2), 0 0 30px rgba(59,130,246,0.1)"
              : "inset 0 0 20px rgba(59,130,246,0.05), 0 0 10px rgba(59,130,246,0.02)",
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

function GitBranch({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  );
}
