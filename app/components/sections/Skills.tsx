"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";

const techCategories = [
  {
    category: "Core",
    label: "01",
    color: "#00D4FF",
    glow: "rgba(0,212,255,0.15)",
    description: "The foundation of everything I build",
    skills: [
      { name: "React", size: "lg" },
      { name: "Next.js", size: "lg" },
      { name: "TypeScript", size: "lg" },
      { name: "JavaScript", size: "md" },
      { name: "HTML / CSS", size: "sm" },
    ],
  },
  {
    category: "Architecture",
    label: "02",
    color: "#7B9EFF",
    glow: "rgba(123,158,255,0.15)",
    description: "Scalable systems & patterns",
    skills: [
      { name: "Micro-Frontend", size: "lg" },
      { name: "Module Federation", size: "md" },
      { name: "Turborepo", size: "md" },
      { name: "Nx Monorepo", size: "md" },
      { name: "Storybook", size: "sm" },
      { name: "NPM Libraries", size: "sm" },
    ],
  },
  {
    category: "Back-End & Runtime",
    label: "03",
    color: "#FFB347",
    glow: "rgba(255,179,71,0.15)",
    description: "Server-side & API integration",
    skills: [
      { name: "Node.js", size: "lg" },
      { name: "NestJS", size: "md" },
      { name: "REST APIs", size: "md" },
      { name: "PWA", size: "md" },
      { name: "Service Workers", size: "sm" },
    ],
  },
  {
    category: "Tools & Practices",
    label: "04",
    color: "#B47BFF",
    glow: "rgba(180,123,255,0.15)",
    description: "Workflow, quality & innovation",
    skills: [
      { name: "AI Tools", size: "lg" },
      { name: "Claude Code", size: "md" },
      { name: "Cursor", size: "md" },
      { name: "Git", size: "md" },
      { name: "Dev Containers", size: "sm" },
      { name: "BPMN", size: "sm" },
    ],
  },
];

const sizeMap = {
  lg: { fontSize: "0.85rem", padding: "8px 18px", fontWeight: 600 },
  md: { fontSize: "0.75rem", padding: "6px 14px", fontWeight: 500 },
  sm: { fontSize: "0.68rem", padding: "4px 11px", fontWeight: 400 },
};

// Decorative floating orbs inside each card
function CardOrbs({ color }: { color: string }) {
  return (
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        {[
          { w: 120, h: 120, top: "-30px", right: "-30px", opacity: 0.12 },
          { w: 60, h: 60, bottom: "20px", right: "40px", opacity: 0.07 },
          { w: 40, h: 40, top: "50%", left: "10px", opacity: 0.06 },
        ].map((orb, i) => (
            <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: orb.w,
                  height: orb.h,
                  top: orb.top,
                  right: orb.right,
                  bottom: orb.bottom,
                  left: orb.left,
                  background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
                  opacity: orb.opacity,
                }}
            />
        ))}
      </div>
  );
}

function CategoryCard({
                        cat,
                        index,
                        inView,
                      }: {
  cat: (typeof techCategories)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
      <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative card-base p-7 overflow-hidden"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${cat.color}40`;
            e.currentTarget.style.boxShadow = `0 0 40px ${cat.glow}`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "";
            e.currentTarget.style.boxShadow = "none";
          }}
          style={{ transition: "border-color 0.3s, box-shadow 0.3s, background 0.3s" }}
      >
        <CardOrbs color={cat.color} />

        {/* Header */}
        <div className="relative flex items-start justify-between mb-6">
          <div>
          <span className="font-mono-dm text-xs" style={{ color: cat.color, opacity: 0.7 }}>
            {cat.label}
          </span>
            <h3
                className="font-syne font-bold text-lg mt-0.5"
                style={{ color: "#EEF2FF" }}
            >
              {cat.category}
            </h3>
            <p className="font-mono-dm text-xs mt-1" style={{ color: "#5A6A7E" }}>
              {cat.description}
            </p>
          </div>
          {/* Decorative accent line */}
          <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12 + 0.3 }}
              style={{
                width: 2,
                height: 40,
                background: `linear-gradient(to bottom, ${cat.color}, transparent)`,
                borderRadius: 4,
                transformOrigin: "top",
                flexShrink: 0,
                marginTop: 4,
              }}
          />
        </div>

        {/* Skill nodes */}
        <div className="relative flex flex-wrap gap-2">
          {cat.skills.map((skill, si) => {
            const sz = sizeMap[skill.size as keyof typeof sizeMap];
            const isHovered = hovered === skill.name;
            return (
                <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.12 + si * 0.07 + 0.25,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    onMouseEnter={() => setHovered(skill.name)}
                    onMouseLeave={() => setHovered(null)}
                    className="cursor-default select-none font-mono-dm flex items-center justify-center"
                    style={{
                      ...sz,
                      borderRadius: "100px",
                      border: `1px solid ${isHovered ? cat.color : `${cat.color}30`}`,
                      color: isHovered ? cat.color : "#8A9AB0",
                      background: isHovered ? `${cat.color}12` : "rgba(15,21,32,0.6)",
                      boxShadow: isHovered ? `0 0 16px ${cat.color}25` : "none",
                      transition: "all 0.2s ease",
                      transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                    }}
                >
                  {skill.name}
                </motion.span>
            );
          })}
        </div>
      </motion.div>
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

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {techCategories.map((cat, i) => (
              <CategoryCard key={cat.category} cat={cat} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom marquee strip */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 rounded-2xl overflow-hidden relative"
            style={{
              border: "1px solid rgba(30,45,64,0.6)",
              background: "rgba(13,17,23,0.5)",
              padding: "20px 0",
            }}
        >
          <p
              className="font-mono-dm text-xs px-8 mb-4"
              style={{ color: "#2A3F58" }}
          >
            // also familiar with
          </p>
          <div className="relative overflow-hidden">
            <motion.div
                className="flex gap-3 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {[
                "Tailwind CSS", "Ant Design", "MUI", "Framer Motion",
                "React Query", "Zustand", "Redux", "Vite", "Webpack",
                "ESLint", "Prettier", "Jest", "Cypress", "Figma",
                "Vercel", "AWS", "Docker", "CI/CD", "Agile",
                // duplicate for seamless loop
                "Tailwind CSS", "Ant Design", "MUI", "Framer Motion",
                "React Query", "Zustand", "Redux", "Vite", "Webpack",
                "ESLint", "Prettier", "Jest", "Cypress", "Figma",
                "Vercel", "AWS", "Docker", "CI/CD", "Agile",
              ].map((tech, i) => (
                  <span
                      key={i}
                      className="font-mono-dm shrink-0"
                      style={{
                        fontSize: "0.7rem",
                        padding: "4px 12px",
                        borderRadius: "100px",
                        border: "1px solid rgba(30,45,64,0.8)",
                        color: "#3A4F66",
                        background: "rgba(15,21,32,0.4)",
                        whiteSpace: "nowrap",
                      }}
                  >
                {tech}
              </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </SectionWrapper>
  );
}