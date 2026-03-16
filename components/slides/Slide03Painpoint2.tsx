"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, slideInLeft } from "@/lib/animations";

export default function Slide03Painpoint2() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 50% 60% at 80% 30%, rgba(224,123,84,0.07) 0%, transparent 60%)"
      }} />

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
        <motion.div variants={slideInLeft} initial="hidden" animate="visible">
          {/* Visual card representing the paper overwhelm */}
          <div className="relative rounded-2xl overflow-hidden"
            style={{ background: "rgba(224,123,84,0.08)", border: "1px solid rgba(224,123,84,0.15)", padding: "40px", aspectRatio: "4/3" }}>
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Paper stack illustration with CSS */}
              {[...Array(8)].map((_, i) => (
                <div key={i} className="absolute rounded-sm"
                  style={{
                    width: `${70 - i * 4}%`,
                    height: `${65 - i * 3}%`,
                    background: `rgba(255,255,255,${0.04 + i * 0.015})`,
                    border: "1px solid rgba(255,255,255,0.08)",
                    transform: `rotate(${(i - 4) * 3}deg) translateY(${i * 6}px)`,
                    zIndex: 8 - i,
                  }}
                />
              ))}
              <div className="relative z-10 text-center">
                <div style={{ fontSize: 64 }}>📚</div>
                <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>Endless papers…</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-8">
          <motion.div variants={staggerItem}>
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(224,123,84,0.15)", color: "var(--color-accent-light)", border: "1px solid rgba(224,123,84,0.25)" }}>
              The Problem
            </span>
          </motion.div>

          <motion.div variants={staggerItem}
            className="rounded-2xl p-6"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="text-5xl font-bold mb-2" style={{ color: "var(--color-accent)" }}>77%</p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 18, lineHeight: 1.6 }}>
              of teachers say that grading contributes significantly to their{" "}
              <span style={{ color: "white", fontWeight: 600 }}>mental stress.</span>
            </p>
          </motion.div>

          <motion.div variants={staggerItem}>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "clamp(16px, 2vw, 22px)", lineHeight: 1.7 }}>
              Leading to students receiving feedback that is both{" "}
              <span style={{ color: "var(--color-accent)", fontWeight: 600 }}>delayed</span> and{" "}
              <span style={{ color: "var(--color-accent)", fontWeight: 600 }}>lacking in clarity.</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
