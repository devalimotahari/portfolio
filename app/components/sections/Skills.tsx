"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";

const techCategories = [
  {
    category: "Core",
    color: "#00D4FF",
    skills: [
      { name: "JavaScript", level: 98 },
      { name: "TypeScript", level: 95 },
      { name: "React", level: 97 },
      { name: "Next.js", level: 95 },
    ],
  },
  {
    category: "Architecture",
    color: "#7B9EFF",
    skills: [
      { name: "Micro-Frontend / Module Federation", level: 90 },
      { name: "Turborepo / Nx Monorepo", level: 88 },
      { name: "Storybook Design Systems", level: 92 },
      { name: "NPM Library Publishing", level: 85 },
    ],
  },
  {
    category: "Back-End & Runtime",
    color: "#FFB347",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "NestJS", level: 70 },
      { name: "REST API Integration", level: 90 },
      { name: "PWA / Service Workers", level: 88 },
    ],
  },
  {
    category: "Tools & Practices",
    color: "#B47BFF",
    skills: [
      { name: "Git / Code Reviews", level: 95 },
      { name: "Dev Container / Docker", level: 80 },
      { name: "AI Tools (Cursor, Claude Code)", level: 90 },
      { name: "BPMN Workflows", level: 75 },
    ],
  },
];

const allTech = [
  "React", "Next.js", "TypeScript", "JavaScript",
  "Tailwind CSS", "Ant Design", "MUI", "Storybook",
  "Node.js", "NestJS", "REST APIs",
  "Turborepo", "Nx", "Module Federation",
  "PWA", "CDN", "ISR", "SSR",
  "Cursor", "Claude Code", "Git", "Dev Containers", "BPMN",
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="font-mono-dm text-xs" style={{ color: "#8A9AB0" }}>{name}</span>
        <span className="font-mono-dm text-xs" style={{ color: color }}>{level}%</span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(30,45,64,0.8)" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}60)`,
            boxShadow: `0 0 8px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="skills" className="section-pad px-6 md:px-12 lg:px-24">
      <SectionHeading
        number="03"
        title="Skills & Stack"
        subtitle="Technologies I work with every day to build exceptional products."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {techCategories.map((cat, ci) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.1 }}
            ref={ci === 0 ? ref : undefined}
            className="card-base p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full" style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
              <h3 className="font-syne font-semibold text-sm" style={{ color: cat.color }}>
                {cat.category}
              </h3>
            </div>
            <div className="space-y-4">
              {cat.skills.map((s, si) => (
                <SkillBar
                  key={s.name}
                  name={s.name}
                  level={s.level}
                  color={cat.color}
                  delay={ci * 0.1 + si * 0.08 + 0.2}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tech cloud */}
      <div
        className="rounded-2xl p-8"
        style={{ border: "1px solid rgba(30,45,64,0.6)", background: "rgba(13,17,23,0.4)" }}
      >
        <p className="font-mono-dm text-xs mb-6" style={{ color: "#5A6A7E" }}>
          // Full tech ecosystem
        </p>
        <div className="flex flex-wrap gap-2">
          {allTech.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.02 * i + 0.3, duration: 0.4 }}
              className="tag-pill"
              whileHover={{ scale: 1.08, y: -2 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
