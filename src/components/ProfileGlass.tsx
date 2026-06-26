"use client";

import React, { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function ProfileGlass() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 14;
      const rotX = (0.5 - y) * 10;
      rotateX.set(rotX);
      rotateY.set(rotY);
    };

    const onLeave = () => {
      rotateX.set(0);
      rotateY.set(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={containerRef}
      className="profile-glass mx-auto w-full max-w-xs sm:max-w-sm"
      style={{ rotateX: springX, rotateY: springY }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <div className="profile-frame">
        <img src="/images/profile.png" alt="Abhilash Guvvala" className="profile-img" />
        <div className="profile-reflection" aria-hidden />
      </div>
    </motion.div>
  );
}
