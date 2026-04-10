"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { ExternalLink, TrendingUp, Globe } from "lucide-react";

const projects = [
  {
    name: "GBT Market",
    description:
      "A high-performance trading platform built with a focus on speed and developer experience. Features TradingView chart integration, configurable forms system, and role-based dashboard architecture for different user access levels.",
    icon: <TrendingUp size={20} />,
    color: "#00D4FF",
    tags: ["React", "TradingView", "Role-Based Auth", "Configurable Forms", "Dashboards"],
    highlights: [
      "TradingView chart integration",
      "Configurable form system",
      "Role-based dashboards",
      "High-performance UI",
    ],
    link: null,
  },
  {
    name: "Palayesh",
    description:
      "A lightning-fast Next.js 14 corporate website built with hybrid rendering strategies (SSR/ISR) for optimal performance and SEO. Features a product catalog, news section, and company pages with refined routing and smooth navigation.",
    icon: <Globe size={20} />,
    color: "#FFB347",
    tags: ["Next.js 14", "SSR", "ISR", "Product Catalog", "SEO", "Hybrid Rendering"],
    highlights: [
      "SSR + ISR hybrid rendering",
      "Product catalog pages",
      "News & company sections",
      "Optimized routing",
    ],
    link: "https://palayesh.co.com",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper
      id="projects"
      className="section-pad px-6 md:px-12 lg:px-24"
      style={{ background: "rgba(13,17,23,0.4)" } as React.CSSProperties}
    >
      <SectionHeading
        number="04"
        title="Projects"
        subtitle="Selected work demonstrating real-world impact."
      />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="card-base p-8 flex flex-col group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${project.color}12`,
                  border: `1px solid ${project.color}30`,
                  color: project.color,
                }}
              >
                {project.icon}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono-dm text-xs transition-colors duration-200"
                  style={{ color: "#5A6A7E" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = project.color)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#5A6A7E")}
                >
                  <ExternalLink size={12} />
                  <span>Live</span>
                </a>
              )}
            </div>

            <h3 className="font-syne font-bold text-xl mb-3" style={{ color: "#EEF2FF" }}>
              {project.name}
            </h3>
            <p
              className="text-sm leading-7 mb-6 flex-1"
              style={{ color: "#8A9AB0", fontFamily: "'Inter', sans-serif" }}
            >
              {project.description}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {project.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2 text-xs"
                  style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif" }}
                >
                  <div
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{ background: project.color }}
                  />
                  {h}
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-6" style={{ borderTop: "1px solid rgba(30,45,64,0.6)" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag-pill"
                  style={{
                    borderColor: `${project.color}25`,
                    color: project.color,
                    background: `${project.color}08`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
