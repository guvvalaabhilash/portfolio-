"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useRef } from "react";

interface TechCardProps {
  name: string;
  level: string;
  description: string;
  category: string;
  delay: number;
}

export function GlowingTechCard({ name, level, description, category, delay }: TechCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, type: "spring", stiffness: 300 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      {/* Glow Background */}
      <motion.div
        className="absolute -inset-0.5 rounded-3xl bg-linear-to-r from-sky-400/20 via-emerald-400/10 to-violet-400/20 opacity-0 blur transition duration-300 group-hover:opacity-100"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Card */}
      <motion.div
        animate={{
          y: isHovered ? -6 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="glass-panel relative rounded-3xl border border-white/10 p-6 transition duration-300 hover:border-sky-400/40"
      >
        {/* Floating Animation */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
          className="space-y-4"
        >
          {/* Icon Area */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-sky-400/20 to-emerald-400/10 text-xl">
            <motion.div
              animate={{
                rotate: isHovered ? 12 : 0,
                scale: isHovered ? 1.15 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {getTechEmoji(name)}
            </motion.div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.35em] text-sky-400/80">{level}</p>
          </div>

          {/* Description - Hidden until hover */}
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? "auto" : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden text-sm leading-6 text-slate-400"
          >
            {description}
          </motion.p>
        </motion.div>

        {/* Glow Effect on Hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl"
          animate={{
            boxShadow: isHovered
              ? "inset 0 0 30px rgba(59,130,246,0.15), 0 0 30px rgba(59,130,246,0.1)"
              : "inset 0 0 15px rgba(59,130,246,0.05)",
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

function getTechEmoji(name: string): string {
  const emojiMap: Record<string, string> = {
    C: "🔷",
    Java: "☕",
    "C#": "🟣",
    HTML5: "🌐",
    CSS3: "🎨",
    JavaScript: "⚡",
    JWT: "🔐",
    Firebase: "🔥",
    Supabase: "🗄️",
    Oracle: "📊",
    "VS Code": "💻",
    Git: "🌳",
    GitHub: "👨‍💻",
    Vercel: "▲",
    Storybook: "📚",
    Sketch: "✏️",
    PowerShell: "⚙️",
  };
  return emojiMap[name] || "⭐";
}

interface ConnectedTechGridProps {
  skills: Array<{
    category: string;
    items: Array<{
      name: string;
      level: string;
      description: string;
    }>;
  }>;
}

export function ConnectedTechGrid({ skills }: ConnectedTechGridProps) {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  return (
    <div className="relative">
      {/* Connection Lines SVG */}
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ zIndex: -1 }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated connecting lines */}
        {skills.map((group, idx) => (
          <motion.line
            key={`line-${idx}`}
            x1="10%"
            y1={`${15 + idx * 25}%`}
            x2="90%"
            y2={`${15 + (idx + 1) * 25}%`}
            stroke="url(#glowGradient)"
            strokeWidth="2"
            opacity="0.2"
            filter="url(#glow)"
            initial={{ strokeDasharray: "1000", strokeDashoffset: "1000" }}
            animate={{
              strokeDashoffset: hoveredTech ? 0 : 1000,
            }}
            transition={{ duration: 0.8 }}
          />
        ))}
      </svg>

      {/* Tech Cards Grid */}
      <div className="space-y-12">
        {skills.map((group, groupIdx) => (
          <div key={group.category}>
            <h3 className="mb-6 text-lg font-semibold text-sky-400">{group.category}</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, itemIdx) => (
                <motion.div
                  key={`${group.category}-${item.name}`}
                  onHoverStart={() => setHoveredTech(item.name)}
                  onHoverEnd={() => setHoveredTech(null)}
                >
                  <GlowingTechCard
                    name={item.name}
                    level={item.level}
                    description={item.description}
                    category={group.category}
                    delay={groupIdx * 0.1 + itemIdx * 0.05}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
