"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-700 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-red-900/60 shadow-[0_12px_40px_rgba(220,38,38,0.25)]"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
      }`}
    >
      {/* Rift line */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-red-700 to-transparent opacity-80" />
      <motion.div
        className="absolute top-0 left-0 h-[2px] w-20 bg-red-500/90 blur-[2px]"
        animate={{ x: ["-20%", "120%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Amity logo */}
        <motion.a
          href="#"
          className="relative flex items-center"
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
        >
          <div className="absolute -inset-3 rounded-full bg-red-600/15 blur-xl opacity-0 transition-opacity duration-500 hover:opacity-100" />
          <Image
            src="/Amity_logo.png"
            alt="Amity University"
            width={180}
            height={60}
            className="relative z-10 h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,0,0,0.4)]"
            priority
          />
        </motion.a>

        {/* Links */}
        <div className="hidden items-center gap-10 md:flex">
          {["Tracks", "Prizes"].map((label) => (
            <motion.a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="group relative text-xs font-semibold uppercase tracking-[0.3em] text-red-100/70"
              whileHover={{ color: "#fecaca" }}
            >
              {label}
              <span className="absolute -bottom-2 left-0 h-[1px] w-0 bg-red-500/80 transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#register"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-sm border border-red-700/60 bg-red-950/30 px-6 py-2.5"
        >
          <motion.span
            className="absolute inset-0 bg-red-600/20"
            animate={{ opacity: [0.1, 0.35, 0.15] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-red-50"
            animate={{ opacity: [1, 0.85, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            Register Now
          </motion.span>
        </motion.a>
      </div>
    </motion.nav>
  );
}
