"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300"
        style={{ background: scrolled ? "rgba(8,11,15,0.85)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(30,45,64,0.6)" : "none" }}>
        <a href="#" className="font-syne font-bold text-lg tracking-tight" style={{ color: "#00D4FF" }}>
          dev<span style={{ color: "#FFB347" }}>ali</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.a key={link.href} href={link.href}
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="font-mono-dm text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "#5A6A7E" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#EEF2FF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#5A6A7E")}>
              {link.label}
            </motion.a>
          ))}
        </div>
        <motion.a href="mailto:devalimotahari@gmail.com"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="hidden md:flex items-center gap-2 font-mono-dm text-xs tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-200"
          style={{ border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,212,255,0.1)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
          Hire Me
        </motion.a>
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ color: "#EEF2FF" }}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: "rgba(8,11,15,0.97)", backdropFilter: "blur(20px)" }}>
            {links.map((link, i) => (
              <motion.a key={link.href} href={link.href}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => setOpen(false)}
                className="font-syne font-bold text-3xl" style={{ color: "#EEF2FF" }}>
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
