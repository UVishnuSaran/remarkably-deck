"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, slideInRight } from "@/lib/animations";

const modules = [
  { label: "Grading & Feedback Tool", color: "#5B5BD6", pct: 25 },
  { label: "Class Progress Tracker", color: "#A855F7", pct: 20 },
  { label: "Custom by Exam & Topic", color: "#6B7280", pct: 15 },
  { label: "AI Curriculum Planning", color: "#4B5563", pct: 20 },
  { label: "Assignment Planning", color: "#374151", pct: 12 },
  { label: "Knowledge Clarification", color: "#1F2937", pct: 8 },
];

export default function Slide07SuccessCase() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 50% 60% at 20% 50%, rgba(91,91,214,0.1) 0%, transparent 60%)"
      }} />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-6">
          <motion.div variants={staggerItem}>
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
              Success Story
            </span>
          </motion.div>
          <motion.div variants={staggerItem}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3.5vw, 44px)", fontWeight: 700, color: "white" }}>
              School Success Case
            </h2>
          </motion.div>

          {[
            { label: "Customer", text: "School under Singapore Ministry of Education." },
            { label: "Painpoint", text: "English essay feedback is very time-consuming, leaving teachers little room to offer in-depth, personalized support to all students." },
            { label: "Impact", text: "77% of teachers report high stress during peak periods. Grading takes so much time that they can't focus on high-impact teaching, while students receive fragmented feedback with little effect on performance." },
          ].map((item) => (
            <motion.div key={item.label} variants={staggerItem}
              className="rounded-xl p-4"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold mb-1" style={{ color: "var(--color-primary-light)" }}>{item.label}</p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{item.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Donut chart visualization */}
        <motion.div variants={slideInRight} initial="hidden" animate="visible" className="flex flex-col items-center gap-6">
          <div className="relative" style={{ width: 240, height: 240 }}>
            <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
              {(() => {
                let offset = 0;
                const r = 45, circ = 2 * Math.PI * r;
                return modules.map((m) => {
                  const dash = (m.pct / 100) * circ;
                  const gap = circ - dash;
                  const el = (
                    <circle key={m.label} cx="60" cy="60" r={r}
                      fill="none" stroke={m.color} strokeWidth="18"
                      strokeDasharray={`${dash} ${gap}`}
                      strokeDashoffset={-offset * circ / 100}
                    />
                  );
                  offset += m.pct;
                  return el;
                });
              })()}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-xs text-center font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>Platform<br />Modules</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full">
            {modules.map((m) => (
              <div key={m.label} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: m.color }} />
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{m.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
