"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const modules = [
  {
    title: "AI Essay Grading Tool",
    color: "var(--color-primary)",
    features: ["Personalized AI essay grading", "Supports handwritten & typed input", "6–7× faster grading", "Tracks student progress"],
  },
  {
    title: "Smart Classroom Management",
    color: "var(--color-accent)",
    features: ["Real-time student performance insights", "Detects learning gaps, refines teaching strategies", "Visualized cohort data"],
  },
  {
    title: "Smart Knowledge Gap Analyzer",
    color: "#A78BFA",
    features: ["Pinpoints student knowledge gaps", "Recommends tailored learning resources", "Auto-generates personalized study paths", "Improves learning outcomes"],
  },
  {
    title: "AI Course Design Tool",
    color: "#34D399",
    features: ["Flexible course template customization", "AI-assisted content creation", "Seamless integration with existing systems", "Scalable personalized learning"],
  },
];

export default function Slide13Customize() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(91,91,214,0.1) 0%, transparent 60%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl w-full z-10">
        <motion.div variants={staggerItem} className="mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
            Platform
          </span>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-8">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 4vw, 48px)", fontWeight: 700, color: "white" }}>
            We customise for your needs
          </h2>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {modules.map((mod) => (
            <motion.div key={mod.title} variants={staggerItem}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderTop: `3px solid ${mod.color}` }}>
              <h3 className="font-bold mb-4 text-sm" style={{ color: mod.color }}>{mod.title}</h3>
              <ul className="space-y-2">
                {mod.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs"
                      style={{ background: `${mod.color}20`, color: mod.color }}>✓</span>
                    <span className="text-xs leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
