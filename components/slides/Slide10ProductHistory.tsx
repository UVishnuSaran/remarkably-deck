"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, slideInLeft } from "@/lib/animations";

const rows = [
  { date: "9/9/2024", assignment: "An Emergency", student: "James", class: "A1" },
  { date: "9/9/2024", assignment: "An Emergency", student: "Charlotte", class: "A1" },
  { date: "9/9/2024", assignment: "An Emergency", student: "Mason", class: "A1" },
  { date: "9/9/2024", assignment: "An Emergency", student: "Ava", class: "A1" },
  { date: "9/9/2024", assignment: "An Emergency", student: "Sophia", class: "A1" },
  { date: "9/9/2024", assignment: "An Emergency", student: "Liam", class: "A1" },
];

export default function Slide10ProductHistory() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 50% 40% at 50% 70%, rgba(91,91,214,0.08) 0%, transparent 60%)"
      }} />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        {/* Table mockup */}
        <motion.div variants={slideInLeft} initial="hidden" animate="visible">
          <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>History</span>
              </div>
              <span className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(91,91,214,0.2)", color: "var(--color-primary-light)" }}>Filter</span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-4 gap-2 mb-2 px-2">
                {["Date","Assignment","Student","Class"].map((h) => (
                  <p key={h} className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.35)" }}>{h}</p>
                ))}
              </div>
              {rows.map((row, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="grid grid-cols-4 gap-2 px-2 py-2 rounded-lg mb-1"
                  style={{ background: "rgba(255,255,255,0.03)" }}>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{row.date}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>{row.assignment}</p>
                  <p className="text-xs font-medium text-white">{row.student}</p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{row.class}</p>
                    <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.15)", color: "#86EFAC", fontSize: 10 }}>✓</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-5">
          <motion.div variants={staggerItem}>
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
              Product Showcase
            </span>
          </motion.div>
          <motion.div variants={staggerItem}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700, color: "white" }}>
              History Page
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14 }}>Complete grading audit trail at a glance</p>
          </motion.div>

          {[
            { title: "Grading History", desc: "Full access to all essays ever graded through Remarkably, searchable and filterable." },
            { title: "Smart Search Bar", desc: "Quickly browse by date range, assignment name, student, or class — find any essay instantly." },
            { title: "One-Click Review", desc: "Re-open any graded essay to review feedback, adjust marks, or export reports." },
          ].map((item) => (
            <motion.div key={item.title} variants={staggerItem} className="rounded-xl p-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="font-semibold mb-1" style={{ color: "white", fontSize: 15 }}>{item.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
