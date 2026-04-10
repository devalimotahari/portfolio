"use client";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";

const skills = [
  "React", "Next.js", "TypeScript", "Micro-Frontend",
  "Node.js", "NestJS", "Turborepo", "PWA", "Module Federation", "Storybook",
];

export default function Hero() {
  return (
    <section
      className="relative min-h-dvh flex flex-col justify-center px-6 md:px-12 lg:px-24 grid-bg pt-20 md:pt-4 overflow-x-hidden"
    >
      <div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", top: -150, right: -150 }} />
      <div className="absolute pointer-events-none" style={{ width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,179,71,0.05) 0%, transparent 70%)", bottom: 50, left: -150 }} />
      <div className="absolute pointer-events-none" style={{ width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,158,255,0.05) 0%, transparent 70%)", bottom: "30%", right: "20%" }} />

      <div className="relative z-10 max-w-5xl">
        {/* Status badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8"
          style={{ border: "1px solid rgba(0,212,255,0.2)", borderRadius: "100px", padding: "6px 16px", background: "rgba(0,212,255,0.05)" }}>
          <span className="w-2 h-2 rounded-full" style={{ background: "#00D4FF", boxShadow: "0 0 8px #00D4FF", animation: "blink 2s infinite" }} />
          <span className="font-mono-dm text-xs" style={{ color: "#00D4FF" }}>Available for opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <h1 className="font-syne font-bold leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", color: "#EEF2FF" }}>
            Ali<br /><span className="gradient-text">Motahari Pour</span>
          </h1>
        </motion.div>

        {/* Title bar */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }} className="flex items-center gap-4 mt-6">
          <div className="h-px w-12" style={{ background: "#FFB347" }} />
          <span className="font-mono-dm text-sm tracking-widest uppercase" style={{ color: "#FFB347" }}>
            Front-End Developer
          </span>
        </motion.div>

        {/* Summary */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-8 text-base leading-relaxed max-w-2xl"
          style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
          5+ years crafting responsive, scalable web applications with{" "}
          <span style={{ color: "#EEF2FF" }}>React & Next.js</span>. Expert in{" "}
          <span style={{ color: "#EEF2FF" }}>Micro-Frontend architecture</span>, large-scale monorepos,
          and leveraging <span style={{ color: "#EEF2FF" }}>AI-powered dev tools</span> to ship high-quality code faster.
        </motion.p>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap gap-8 mt-8"
          style={{ borderTop: "1px solid rgba(30,45,64,0.5)" }}>
          {[
            { value: "5+", label: "Years Experience" },
            { value: "5", label: "Companies" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-syne font-bold text-2xl" style={{ color: "#00D4FF", textShadow: "0 0 20px rgba(0,212,255,0.5)" }}>{stat.value}</div>
              <div className="font-mono-dm text-xs mt-1" style={{ color: "#5A6A7E" }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
          className="flex flex-wrap items-center gap-4 mt-8">
          <a href="#experience"
            className="font-syne font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7B9EFF)", color: "#080B0F" }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 30px rgba(0,212,255,0.4)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
            View Experience
          </a>
          <a href="mailto:devalimotahari@gmail.com"
            className="font-syne font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300"
            style={{ border: "1px solid rgba(255,179,71,0.4)", color: "#FFB347" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,179,71,0.08)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}>
            Get In Touch
          </a>
          <div className="flex items-center gap-3">
            {[
              { icon: <GithubIcon size={16} />, href: "https://github.com/devalimotahari", label: "GitHub" },
              { icon: <LinkedinIcon size={16} />, href: "https://www.linkedin.com/in/ali-motaharipour/", label: "LinkedIn" },
              { icon: <Mail size={16} />, href: "mailto:devalimotahari@gmail.com", label: "Email" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200"
                style={{ border: "1px solid rgba(30,45,64,1)", color: "#5A6A7E" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)"; e.currentTarget.style.color = "#00D4FF"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(30,45,64,1)"; e.currentTarget.style.color = "#5A6A7E"; }}
                aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Skill pills */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-wrap gap-2 mt-12">
          {skills.map((skill, i) => (
            <motion.span key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 + i * 0.06 }} className="tag-pill">
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-6 hidden md:flex left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono-dm text-xs" style={{ color: "#5A6A7E" }}>scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={14} style={{ color: "#5A6A7E" }} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>
    </section>
  );
}
