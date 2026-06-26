"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, GitBranch, Sparkles, Terminal, ShieldCheck } from "lucide-react";
import GitHubPanel from "@/components/GitHubPanel";
import { MagneticCursor } from "@/components/PremiumInteractions";
import { CinematicNatureBackground } from "@/components/PremiumBackground";
import { ConnectedTechGrid } from "@/components/GlowingTechCard";
import { HolographicProjectCard } from "@/components/HolographicProjectCard";
import { about, goals, profile, projects, certifications, skills } from "@/lib/portfolioData";
import ProfileGlass from "@/components/ProfileGlass";

const AdvancedHeroScene = dynamic(() => import("@/components/AdvancedHeroScene"), {
  ssr: false,
  loading: () => <div className="pointer-events-none absolute inset-0 -z-10 bg-slate-950/70" />,
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <MagneticCursor />
      <CinematicNatureBackground />
      <AdvancedHeroScene />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-6 py-8 sm:px-8 lg:px-12">
        <nav className="flex flex-col gap-4 border-b border-white/10 pb-6 text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-slate-300">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sky-400">AG</span>
            <span>Interactive Portfolio</span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#about" className="hover:text-slate-100">About</a>
            <a href="#skills" className="hover:text-slate-100">Skills</a>
            <a href="#portfolio" className="hover:text-slate-100">Projects</a>
            <a href="#github" className="hover:text-slate-100">GitHub</a>
            <a href="#contact" className="hover:text-slate-100">Contact</a>
          </div>
        </nav>

        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }} className="space-y-8">
            <p className="inline-flex items-center rounded-full border border-slate-600/70 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.4em] text-sky-400/90">
              Premium digital exhibition
            </p>
            <div className="space-y-6">
              <div className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <p className="text-slate-400">Hello 👋 I'm</p>
                <p className="mt-3 text-transparent bg-clip-text bg-linear-to-r from-sky-400 to-emerald-400">Abhilash Guvvala</p>
              </div>
              <p className="max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                {profile.statement}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#portfolio" className="btn-primary">
                Explore Portfolio
                <ArrowRight size={18} />
              </a>
              <a href="/resume.pdf" className="btn-secondary">
                <Download size={18} />
                Download Resume
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail size={18} />
                Contact Me
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass-panel rounded-3xl p-5 text-slate-300">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Current Focus</p>
                <p className="mt-4 text-lg font-semibold text-white">Learning full-stack flow</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 text-slate-300">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Availability</p>
                <p className="mt-4 text-lg font-semibold text-white">Open for collaborations</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 text-slate-300">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Signature</p>
                <p className="mt-4 text-lg font-semibold text-white">Minimal luxury motion</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="glass-card relative overflow-hidden rounded-[38px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl ring-1 ring-white/5">
            <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-400/50 via-cyan-400/50 to-emerald-400/50 blur-xl" />
            <div className="relative grid gap-5 p-6">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Interactive canvas</p>
                <h2 className="text-3xl font-semibold text-white">Explore a futuristic 3D room</h2>
                <p className="max-w-lg text-sm leading-7 text-slate-300">
                  Rotate, zoom, and discover an elegant developer exhibition designed for recruiters, collaborators, and ambitious hiring teams.
                </p>
              </div>
              <div className="grid gap-4 rounded-[28px] border border-white/10 bg-slate-900/80 p-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <Sparkles className="text-sky-400" />
                  <span>Immersive motion without clutter</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <ShieldCheck className="text-emerald-400" />
                  <span>Minimal luxury with performance-first design</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Terminal className="text-slate-200" />
                  <span>Technologies: React, Three.js, GSAP, Framer Motion</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="grid gap-8 lg:grid-cols-[0.95fr_0.8fr]">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }} className="glass-card rounded-[38px] border border-white/10 bg-slate-950/80 p-8">
            <p className="section-title">About Me</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Immersive storytelling with elegant technical polish.</h2>
            <p className="mt-6 text-base leading-8 text-slate-300">{about.intro}</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <h3 className="text-lg font-semibold text-white">Current Focus</h3>
                <ul className="space-y-3 text-sm text-slate-400">
                  {about.currentFocus.map((item) => (<li key={item}>• {item}</li>))}
                </ul>
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <h3 className="text-lg font-semibold text-white">Open To</h3>
                <ul className="space-y-3 text-sm text-slate-400">
                  {about.openTo.map((item) => (<li key={item}>• {item}</li>))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="glass-card rounded-[38px] border border-white/10 bg-slate-950/80 p-8">
            <p className="section-title">Information Sphere</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">3D-inspired profile room</h2>
            <div className="mt-8 space-y-6">
              <div className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Ask Me About</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-100">
                  {about.askMeAbout.map((skill) => (<span key={skill} className="rounded-2xl bg-white/5 px-3 py-2">{skill}</span>))}
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                <ProfileGlass />
              </div>
              <div className="space-y-3 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Interests</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-100">
                  {about.interests.map((interest) => (<span key={interest} className="rounded-2xl bg-slate-800 px-3 py-2 text-slate-200">{interest}</span>))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Timeline</p>
                <div className="mt-5 space-y-4 text-slate-300">
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-sky-400">2024</p>
                    <p className="mt-2 text-base font-semibold text-white">Building web experiences with 3D motion.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-sky-400">2023</p>
                    <p className="mt-2 text-base font-semibold text-white">Strengthening fundamentals and launching projects.</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/90 p-4">
                    <p className="text-sm text-sky-400">2022</p>
                    <p className="mt-2 text-base font-semibold text-white">Exploring storytelling, design, and developer tools.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-title">Skills Matrix</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Floating skill spheres with premium detail.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Hover each skill to reveal proficiency and related project context in a smooth interactive flow.
            </p>
          </div>
          <ConnectedTechGrid skills={skills} />
        </section>

        <section id="goals" className="grid gap-6 xl:grid-cols-2">
          {goals.map((goal) => (
            <motion.article key={goal} whileHover={{ y: -6 }} className="glass-card rounded-4xl border border-white/10 p-8 text-slate-300 transition">
              <div className="flex items-center gap-3 text-sky-400">
                <Sparkles />
                <p className="uppercase tracking-[0.35em] text-slate-400">Goal</p>
              </div>
              <p className="mt-4 text-2xl font-semibold text-white">{goal}</p>
            </motion.article>
          ))}
        </section>

        <section id="portfolio" className="space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-title">Projects</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Glass cards with cinematic detail.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Each project expands through motion and layered structure to deliver a premium showcase.
            </p>
          </div>
          <div className="grid gap-6 xl:grid-cols-3">
            {projects.map((project, idx) => (
              <HolographicProjectCard key={project.title} project={project} delay={idx * 0.1} />
            ))}
          </div>
        </section>

        <section id="certifications" className="space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-title">Certifications</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Rotating glass showcase.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Each certification is presented with premium layering, hover motion, and a polished gallery feel.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {certifications.map((cert) => (
              <motion.div key={cert.title} whileHover={{ y: -6, rotateZ: 1 }} className="glass-card rounded-4xl border border-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Certificate</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{cert.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{cert.issuer}</p>
                <div className="mt-6 rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p className="font-medium text-white">Year</p>
                  <p className="mt-2">{cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="github">
          <GitHubPanel />
        </section>

        <section id="contact" className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }} className="glass-card rounded-[38px] border border-white/10 bg-slate-950/80 p-8">
            <p className="section-title">Contact Space</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Reach out for collaboration or a creative technical conversation.</h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">
              I’m available for ambitious projects, open-source contribution, and experimental digital experiences.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a href="mailto:guvvalaabhilash@gmail.com" className="btn-primary justify-center">
                <Mail size={18} /> Email Me
              </a>
              <a href="https://github.com/Abhilash-guvvala1" target="_blank" rel="noreferrer" className="btn-secondary justify-center">
                <GitBranch size={18} /> GitHub Profile
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="glass-card rounded-[38px] border border-white/10 bg-slate-950/80 p-8">
            <p className="section-title">Availability</p>
            <div className="mt-6 space-y-5">
              <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-5 text-slate-300">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Status</p>
                <p className="mt-3 text-2xl font-semibold text-white">Open for creative and technical opportunities</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-5 text-slate-300">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Live Controls</p>
                <ul className="mt-4 space-y-3 text-sm leading-7">
                  <li>• Animated contact form preview</li>
                  <li>• Keyboard inspiration and shortcuts</li>
                  <li>• Interactive glass panels and motion cues</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="glass-card rounded-[38px] border border-white/10 bg-slate-950/80 p-10 text-center">
          <p className="section-title">Quote</p>
          <h2 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
            "Believe in yourself. Stay honest with your efforts. Keep going, even when it's difficult."
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-400">A simple principle for long-term growth and strong technical work.</p>
        </section>
      </div>
    </main>
  );
}
