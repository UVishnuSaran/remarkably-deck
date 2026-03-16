"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const stats = [
  { value: "3,000+", label: "Teachers & Students", desc: "Served worldwide, with core markets in Singapore, China, and Southeast Asia." },
  { value: "10+", label: "Partner Schools", desc: "Collaborated to shape tailored essay grading workflows, including MOE Singapore." },
  { value: "5×", label: "Faster Grading", desc: "Our product helped teachers grade five times faster with better results." },
  { value: "40%+", label: "Performance Boost", desc: "Students saw a 40% performance boost after one month of using Remarkably." },
];

export default function Slide05About() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(91,91,214,0.12) 0%, transparent 65%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl w-full z-10">
        <motion.div variants={staggerItem} className="mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
            About Us
          </span>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-10">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, color: "white" }}>
            Proven at Scale
          </h2>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div key={s.value} variants={staggerItem}
              whileHover={{ scale: 1.03, borderColor: "rgba(91,91,214,0.4)" }}
              className="rounded-2xl p-6 transition-all"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderTop: `3px solid ${i % 2 === 0 ? "var(--color-primary)" : "var(--color-accent)"}`,
              }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 700, color: "white", lineHeight: 1 }}>
                {s.value}
              </p>
              <p className="font-semibold mt-2 mb-3" style={{ color: i % 2 === 0 ? "var(--color-primary-light)" : "var(--color-accent-light)", fontSize: 14 }}>
                {s.label}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
