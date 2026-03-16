"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Slide04Impact() {
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(91,91,214,0.1) 0%, transparent 60%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-4xl w-full text-center z-10">
        <motion.div variants={staggerItem} className="mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
            The Cost
          </span>
        </motion.div>

        <motion.div variants={staggerItem} className="mb-4">
          <p style={{ fontSize: "clamp(18px, 2.5vw, 26px)", color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>
            When <span style={{ color: "var(--color-primary-light)", fontWeight: 700 }}>17%</span> of a teacher&apos;s time is spent on grading alone,
          </p>
        </motion.div>

        <motion.div variants={staggerItem} className="mb-12">
          <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 700, color: "white", lineHeight: 1.2 }}>
            it translates to a hidden cost of{" "}
            <span style={{ color: "var(--color-accent)" }}>USD $200,000</span>
            <br />per school each year.
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-3 gap-6 mt-8">
          {[
            { who: "Teachers Experience", what: "Mental Stress", icon: "🧠", color: "var(--color-accent)" },
            { who: "Schools Experience", what: "Significant Costs", icon: "💸", color: "var(--color-primary-light)" },
            { who: "Students Experience", what: "Stagnant Grades", icon: "📉", color: "#A78BFA" },
          ].map((item) => (
            <motion.div key={item.who} variants={staggerItem}
              className="rounded-2xl p-6 text-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <p className="text-sm mb-2" style={{ color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{item.who}</p>
              <p className="text-lg font-bold" style={{ color: item.color }}>{item.what}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={staggerItem} className="mt-8">
          <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.25)" }}>
            * Based on data from our partner schools.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
