"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface TechIconProps {
  name: string;
  icon: React.ReactNode;
  delay: number;
}

export function TechIcon({ name, icon, delay }: TechIconProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        animate={{
          y: isHovered ? -8 : 0,
          scale: isHovered ? 1.08 : 1,
        }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        className="glass-panel rounded-[28px] border border-white/10 p-6 backdrop-blur-xl transition duration-300 hover:border-sky-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]"
      >
        <div className="relative flex flex-col items-center gap-4">
          <div className="group/icon relative h-16 w-16">
            <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-sky-400/20 via-transparent to-slate-900/40 transition duration-300 group-hover/icon:from-sky-400/40" />
            <motion.div
              animate={{
                rotateZ: isHovered ? 6 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="relative flex h-full w-full items-center justify-center text-2xl text-slate-100"
            >
              {icon}
            </motion.div>
          </div>
          <p className="text-center text-sm font-semibold text-slate-100">{name}</p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 rounded-[28px] bg-linear-to-t from-sky-400/0 via-transparent to-slate-100/5 opacity-0 group-hover:opacity-100"
        />
      </motion.div>
    </motion.div>
  );
}

export const TechIcons = {
  // Programming Languages
  c: "C",
  java: "☕",
  csharp: "C#",
  // Web Technologies
  html5: "🌐",
  css3: "🎨",
  javascript: "⚡",
  // Backend & Auth
  jwt: "🔐",
  // Databases
  firebase: "🔥",
  supabase: "🗄️",
  oracle: "📊",
  // Tools
  vscode: "💻",
  git: "🌳",
  github: "👁️",
  vercel: "▲",
  storybook: "📚",
  sketch: "✏️",
  powershell: "⚙️",
} as const;
