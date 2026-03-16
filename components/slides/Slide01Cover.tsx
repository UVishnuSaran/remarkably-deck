"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Slide01Cover() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center relative">
      {/* Gradient overlay for extra depth */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(91,91,214,0.15) 0%, transparent 70%)"
      }} />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center gap-6 z-10 text-center px-8"
      >
        <motion.div variants={staggerItem}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ background: "rgba(91,91,214,0.15)", border: "1px solid rgba(91,91,214,0.3)" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--color-primary-light)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--color-primary-light)" }}>AI-Powered Education</span>
          </div>
        </motion.div>

        <motion.div variants={staggerItem}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(64px, 12vw, 140px)", fontWeight: 300, color: "white", letterSpacing: "-0.03em", lineHeight: 1 }}>
            remarkably
          </h1>
        </motion.div>

        <motion.div variants={staggerItem}>
          <p style={{ fontSize: "clamp(18px, 2.5vw, 28px)", fontWeight: 600, color: "rgba(255,255,255,0.85)", letterSpacing: "0.02em" }}>
            Revolutionizing Education with AI
          </p>
        </motion.div>

        <motion.div variants={staggerItem} className="flex gap-3 mt-4">
          {["Essay Grading", "Classroom Analytics", "Student Progress"].map((tag) => (
            <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom decoration line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
        style={{ width: 120, height: 1, background: "linear-gradient(90deg, transparent, rgba(91,91,214,0.6), transparent)" }}
      />
    </div>
  );
}
