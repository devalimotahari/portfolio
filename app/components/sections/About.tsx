"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { Code2, Layers, Zap, Users } from "lucide-react";

function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const spring = useSpring(count, { duration: 1500, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toString() + suffix);

  useEffect(() => {
    if (inView) count.set(to);
  }, [inView, count, to]);

  return (
    <motion.span ref={ref} className="font-syne font-bold" style={{ color: "#00D4FF", fontSize: "2.5rem" }}>
      {display}
    </motion.span>
  );
}

const highlights = [
  {
    icon: <Code2 size={20} />,
    title: "Architecture",
    desc: "Micro-Frontend with Module Federation, Monorepo with Turborepo & Nx",
  },
  {
    icon: <Layers size={20} />,
    title: "Design Systems",
    desc: "Built & published NPM UI libraries, maintained Storybook design systems",
  },
  {
    icon: <Zap size={20} />,
    title: "Performance",
    desc: "30% faster page loads via Next.js ISR, CDN caching & PWA optimization",
  },
  {
    icon: <Users size={20} />,
    title: "AI-Powered Dev",
    desc: "AI Fluency certified; championed Cursor & Claude Code in team workflows",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="about" className="section-pad px-6 md:px-12 lg:px-24">
      <SectionHeading
        number="01"
        title="About Me"
        subtitle="A passionate builder who cares deeply about developer experience and end-user delight."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start" ref={ref}>
        {/* Left: Text */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-base leading-8"
            style={{ color: "#8A9AB0", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            I&apos;m a{" "}
            <span style={{ color: "#EEF2FF", fontWeight: 500 }}>Front-End Developer</span> with over
            5 years of experience building scalable, performant web applications. My work spans
            complex admin dashboards, design systems, and intricate form workflows. always with a
            laser focus on <span style={{ color: "#EEF2FF", fontWeight: 500 }}>code clarity</span>{" "}
            and long-term maintainability.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-base leading-8 mt-5"
            style={{ color: "#8A9AB0", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            I&apos;ve architected{" "}
            <span style={{ color: "#00D4FF" }}>Micro-Frontend systems</span> with Module
            Federation, led large-scale monorepo setups, and championed AI-powered tooling to
            elevate team output quality. I hold an{" "}
            <span style={{ color: "#FFB347" }}>AI Fluency certification</span> and actively
            integrate tools like Cursor and Claude Code into daily workflows.
          </motion.p>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <a
              href="mailto:devalimotahari@gmail.com"
              className="font-mono-dm text-xs"
              style={{ color: "#5A6A7E" }}
            >
              devalimotahari@gmail.com
            </a>
            <span style={{ color: "#1E2D40" }}>|</span>
            <span className="font-mono-dm text-xs" style={{ color: "#5A6A7E" }}>
              +989214383969
            </span>
          </motion.div>
        </div>

        {/* Right: Highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i + 0.2 }}
              className="card-base p-5 group cursor-default"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.2)",
                  color: "#00D4FF",
                }}
              >
                {h.icon}
              </div>
              <h3
                className="font-syne font-semibold text-sm mb-2"
                style={{ color: "#EEF2FF" }}
              >
                {h.title}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif" }}
              >
                {h.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
