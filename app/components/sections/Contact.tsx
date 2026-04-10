"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "../ui/SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";

const contacts = [
  { icon: <Mail size={18} />, label: "Email", value: "devalimotahari@gmail.com", href: "mailto:devalimotahari@gmail.com", color: "#00D4FF" },
  { icon: <Phone size={18} />, label: "Phone", value: "+98 921 438 3969", href: "tel:+989214383969", color: "#7B9EFF" },
  { icon: <LinkedinIcon size={18} />, label: "LinkedIn", value: "ali-motaharipour", href: "https://www.linkedin.com/in/ali-motaharipour/", color: "#FFB347" },
  { icon: <GithubIcon size={18} />, label: "GitHub", value: "devalimotahari", href: "https://github.com/devalimotahari", color: "#B47BFF" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="contact" className="section-pad px-6 md:px-12 lg:px-24"
      style={{ background: "rgba(13,17,23,0.4)" } as React.CSSProperties}>
      <SectionHeading number="06" title="Get In Touch" subtitle="Open to new opportunities, collaborations, or just a good conversation." />
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <motion.h3 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }} className="font-syne font-bold text-2xl md:text-3xl mb-5 leading-snug" style={{ color: "#EEF2FF" }}>
            Let&apos;s build something <span className="gradient-text">remarkable</span> together.
          </motion.h3>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }} className="text-sm leading-8 mb-8"
            style={{ color: "#8A9AB0", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            I&apos;m currently open to full-time roles, freelance projects, and exciting collaborations.
            Whether you need a senior front-end engineer to architect your next product or want to discuss
            Micro-Frontend strategies — I&apos;d love to connect.
          </motion.p>
          <motion.a initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }} href="mailto:devalimotahari@gmail.com"
            className="inline-flex items-center gap-3 font-syne font-bold text-sm px-7 py-4 rounded-full transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7B9EFF)", color: "#080B0F" }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 40px rgba(0,212,255,0.35)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
            Send Me an Email <ArrowUpRight size={16} />
          </motion.a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.map((c, i) => (
            <motion.a key={c.label} href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 + 0.15 }}
              className="card-base p-5 group flex flex-col gap-3" whileHover={{ y: -4 }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${c.color}12`, border: `1px solid ${c.color}25`, color: c.color }}>
                {c.icon}
              </div>
              <div>
                <p className="font-mono-dm text-xs mb-1" style={{ color: "#5A6A7E" }}>{c.label}</p>
                <p className="font-syne font-semibold text-sm break-all transition-colors duration-200 group-hover:text-white" style={{ color: "#8A9AB0" }}>{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
