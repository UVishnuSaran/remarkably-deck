"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Slide02Painpoint1() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 20% 80%, rgba(224,123,84,0.08) 0%, transparent 60%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-5xl z-10">
        <motion.div variants={staggerItem} className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(224,123,84,0.15)", color: "var(--color-accent-light)", border: "1px solid rgba(224,123,84,0.25)" }}>
            The Problem
          </span>
        </motion.div>

        <motion.div variants={staggerItem} className="mb-8">
          <h2 className="text-2xl md:text-3xl mb-2" style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>
            On average,
          </h2>
          <p style={{ fontSize: "clamp(28px, 4.5vw, 56px)", fontWeight: 700, color: "white", lineHeight: 1.2 }}>
            <span style={{ color: "var(--color-primary-light)" }}>one</span> English assignment takes{" "}
            <span style={{ color: "var(--color-accent)" }}>15 minutes</span> to grade.
          </p>
        </motion.div>

        <motion.div variants={staggerItem}
          className="w-24 h-px mb-8"
          style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.2), transparent)" }}
        />

        <motion.div variants={staggerItem}>
          <h2 className="text-2xl md:text-3xl mb-2" style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>
            For a class of 50 students,
          </h2>
          <p style={{ fontSize: "clamp(28px, 4.5vw, 56px)", fontWeight: 700, color: "white", lineHeight: 1.2 }}>
            it takes a teacher up to{" "}
            <span style={{ color: "var(--color-accent)" }}>12 hours</span> to grade everything.
          </p>
        </motion.div>

        <motion.div variants={staggerItem} className="mt-12">
          <p className="text-sm italic" style={{ color: "rgba(255,255,255,0.3)" }}>
            * Applies to all humanities subjects including English, Economics, History, and Chinese.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
