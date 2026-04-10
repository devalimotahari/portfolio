"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="education" className="section-pad px-6 md:px-12 lg:px-24">
      <SectionHeading
        number="05"
        title="Education & Certifications"
        subtitle="Academic foundation and continuous learning."
      />
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="card-base p-8 group"
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)", color: "#00D4FF" }}>
            <GraduationCap size={22} />
          </div>
          <div className="font-mono-dm text-xs mb-2" style={{ color: "#5A6A7E" }}>Bachelor&apos;s Degree</div>
          <h3 className="font-syne font-bold text-xl mb-1" style={{ color: "#EEF2FF" }}>Computer Engineering</h3>
          <p className="font-syne font-medium text-sm" style={{ color: "#00D4FF" }}>Mohajer Technical University</p>
          <p className="text-xs mt-4 leading-relaxed" style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif" }}>
            Strong foundation in software engineering principles, algorithms, and computer science fundamentals that underpins a professional front-end career.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="card-base p-8 group"
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
            style={{ background: "rgba(255,179,71,0.1)", border: "1px solid rgba(255,179,71,0.2)", color: "#FFB347" }}>
            <Award size={22} />
          </div>
          <div className="font-mono-dm text-xs mb-2" style={{ color: "#5A6A7E" }}>Professional Certification</div>
          <h3 className="font-syne font-bold text-xl mb-1" style={{ color: "#EEF2FF" }}>AI Fluency Certification</h3>
          <p className="font-syne font-medium text-sm" style={{ color: "#FFB347" }}>AI-Powered Development</p>
          <p className="text-xs mt-4 leading-relaxed" style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif" }}>
            Certified in leveraging AI-powered coding agents (Cursor, Claude Code), championing adoption into team workflows to significantly improve development velocity and output quality.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {["Cursor", "Claude Code", "AI Workflows", "Dev Velocity"].map((tag) => (
              <span key={tag} className="tag-amber">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
