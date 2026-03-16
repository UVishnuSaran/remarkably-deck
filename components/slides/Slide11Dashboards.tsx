"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const dashboards = [
  {
    title: "Class Performance Overview",
    desc: "Filter by class to view score distributions and identify common improvement areas across student essays.",
    icon: "📊",
    color: "var(--color-primary)",
  },
  {
    title: "Assignment Insights",
    desc: "Filter by assignment to view student score distributions and uncover common mistakes in that specific assignment.",
    icon: "🔍",
    color: "var(--color-accent)",
  },
  {
    title: "Student Performance",
    desc: "Track an individual student's past assignment scores, highlighting strengths and areas for improvement over time.",
    icon: "📈",
    color: "#A78BFA",
  },
];

export default function Slide11Dashboards() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(91,91,214,0.1) 0%, transparent 65%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-5xl w-full z-10">
        <motion.div variants={staggerItem} className="mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
            Product Showcase
          </span>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-10">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 4vw, 48px)", fontWeight: 700, color: "white" }}>
            Essential Dashboards
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16 }}>Data-driven insights for smarter teaching decisions</p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dashboards.map((d) => (
            <motion.div key={d.title} variants={staggerItem}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl p-6"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderTop: `3px solid ${d.color}` }}>
              <div className="text-4xl mb-4">{d.icon}</div>
              <h3 className="font-bold mb-3" style={{ color: "white", fontSize: 18 }}>{d.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{d.desc}</p>

              {/* Mini chart decoration */}
              <div className="mt-5 flex items-end gap-1.5 h-12">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm transition-all"
                    style={{ height: `${h}%`, background: `${d.color}${i === 5 ? "CC" : "40"}` }} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
