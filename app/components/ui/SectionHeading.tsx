"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Props {
  number: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ number, title, subtitle }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="mb-16">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-4"
      >
        <span
          className="font-mono-dm text-xs tracking-widest"
          style={{ color: "#00D4FF" }}
        >
          {number}
        </span>
        <div
          className="h-px flex-1 max-w-[60px]"
          style={{ background: "linear-gradient(90deg, #00D4FF, transparent)" }}
        />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-syne font-bold text-3xl md:text-4xl"
        style={{ color: "#EEF2FF" }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3 text-sm"
          style={{ color: "#5A6A7E", fontFamily: "'Inter', sans-serif" }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
