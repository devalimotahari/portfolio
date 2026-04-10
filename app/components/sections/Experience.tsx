"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Idekavan Group (Behtarino)",
    role: "Front-End Developer",
    period: "11/2025 — 03/2026",
    color: "#00D4FF",
    tags: ["Micro-Frontend", "Module Federation", "Next.js", "Turborepo", "NPM Library", "AI Tools"],
    bullets: [
      "Architected a modular admin panel with Micro-Frontend architecture & Module Federation, enabling independent deployment across feature teams.",
      "Contributed to a Next.js Monorepo structure using Turborepo — collaborating on architecture decisions and development across packages.",
      "Designed, built, and published an NPM UI component library, standardizing design patterns across multiple projects.",
      "Earned AI Fluency certification and championed Cursor & Claude Code adoption, significantly improving team velocity and code quality.",
    ],
  },
  {
    company: "Zamin",
    role: "Front-End Developer",
    period: "2023 — 11/2025",
    color: "#7B9EFF",
    tags: ["Next.js ISR", "Storybook", "PWA", "Nx", "Dev Container", "Persian Calendar"],
    bullets: [
      "Developed and optimized core front-end features for Balonet — a production-level web application focused on performance and UX.",
      "Built and maintained a Design System with Storybook, creating a centralized component library for cross-team consistency.",
      "Configured a Dev Container environment for an Nx monorepo, reducing onboarding friction across teams.",
      "Implemented a custom Gantt chart with full Persian calendar support — no third-party libraries.",
      "Leveraged PWA features (client caching, offline support, background sync) — achieved 10% decrease in user drop-offs.",
      "Achieved 30% faster page loads and improved SEO via Next.js ISR and CDN caching.",
    ],
  },
  {
    company: "Laleh Zaran Jam",
    role: "Front-End Developer",
    period: "2022 — 2023",
    color: "#FFB347",
    tags: ["React", "BPMN", "Form Builder", "Reusable Components"],
    bullets: [
      "Engineered a smart form builder application for dynamic form creation and management.",
      "Implemented complex business logic and workflows using BPMN (Business Process Model and Notation) mechanisms.",
      "Created reusable, scalable components to streamline development across the platform.",
    ],
  },
  {
    company: "Almas IT",
    role: "Front-End Developer",
    period: "05/2022 — 12/2022",
    color: "#FF7B9E",
    tags: ["React", "Ant Design", "NestJS Integration", "Enterprise UI"],
    bullets: [
      "Developed Front-End solutions for corporate projects using React and the Ant Design component library.",
      "Worked with NestJS back-end services, ensuring effective API integration.",
      "Delivered enterprise-level UIs with a focus on usability, consistency, and scalability.",
    ],
  },
  {
    company: "Nopham",
    role: "Front-End Developer",
    period: "2020 — 2022",
    color: "#B47BFF",
    tags: ["React", "MUI", "Admin Panels", "Code Reviews"],
    bullets: [
      "Started as a Front-End Intern, contributing to the Persian Emsisoft project.",
      "Developed and maintained feature-rich admin panels using React and MUI, translating UI/UX designs into responsive interfaces.",
      "Actively participated in code reviews and championed front-end best practices within the team.",
    ],
  },
];

function ExperienceCard({ exp, index }: { exp: (typeof experiences)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10"
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
        className="absolute -left-2.5 top-6 w-4 h-4 rounded-full flex items-center justify-center"
        style={{
          background: exp.color,
          boxShadow: `0 0 12px ${exp.color}60`,
          transform: "translateX(-50%)",
          marginLeft: "1px",
        }}
      >
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#080B0F" }} />
      </motion.div>

      <div className="card-base p-6 group">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
          <div>
            <h3
              className="font-syne font-bold text-lg"
              style={{ color: "#EEF2FF" }}
            >
              {exp.role}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Briefcase size={12} style={{ color: exp.color }} />
              <span className="font-syne font-semibold text-sm" style={{ color: exp.color }}>
                {exp.company}
              </span>
            </div>
          </div>
          <span
            className="font-mono-dm text-xs shrink-0 px-3 py-1 rounded-full"
            style={{
              color: "#5A6A7E",
              border: "1px solid rgba(30,45,64,0.8)",
              background: "rgba(15,21,32,0.6)",
            }}
          >
            {exp.period}
          </span>
        </div>

        <ul className="space-y-2 mb-5">
          {exp.bullets.map((b, bi) => (
            <li key={bi} className="flex gap-2 text-sm" style={{ color: "#8A9AB0", fontFamily: "'Inter', sans-serif" }}>
              <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: exp.color }} />
              {b}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {exp.tags.map((tag) => (
            <span key={tag} className="tag-pill" style={{ borderColor: `${exp.color}30`, color: exp.color, background: `${exp.color}08` }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      className="section-pad px-6 md:px-12 lg:px-24"
      style={{ background: "rgba(13,17,23,0.4)" } as React.CSSProperties}
    >
      <SectionHeading
        number="02"
        title="Experience"
        subtitle="5+ years across startups and product companies — from intern to architect."
      />

      <div
        className="relative"
        style={{ borderLeft: "1px solid rgba(30,45,64,0.8)", marginLeft: "1px" }}
      >
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
