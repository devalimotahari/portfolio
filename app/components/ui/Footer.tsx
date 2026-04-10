"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer() {
  const socials = [
    { icon: <GithubIcon size={14} />, href: "https://github.com/devalimotahari" },
    { icon: <LinkedinIcon size={14} />, href: "https://www.linkedin.com/in/ali-motaharipour/" },
    { icon: <Mail size={14} />, href: "mailto:devalimotahari@gmail.com" },
  ];

  return (
    <footer className="px-6 md:px-12 lg:px-24 py-10" style={{ borderTop: "1px solid rgba(30,45,64,0.6)" }}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-syne font-bold text-base" style={{ color: "#00D4FF" }}>
            dev<span style={{ color: "#FFB347" }}>ali</span>
          </span>
          <span className="font-mono-dm text-xs" style={{ color: "#5A6A7E" }}>Ali Motahari Pour — Front-End Developer</span>
        </div>
        <div className="flex items-center gap-4">
          {socials.map((s, i) => (
            <motion.a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              whileHover={{ y: -2 }} className="transition-colors duration-200" style={{ color: "#5A6A7E" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#00D4FF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#5A6A7E")}>
              {s.icon}
            </motion.a>
          ))}
        </div>
        <span className="font-mono-dm text-xs" style={{ color: "#2A3F58" }}>
          © {new Date().getFullYear()} — Built with Next.js
        </span>
      </div>
    </footer>
  );
}
