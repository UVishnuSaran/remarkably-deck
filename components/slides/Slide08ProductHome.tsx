"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, slideInLeft } from "@/lib/animations";

export default function Slide08ProductHome() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 50% 40% at 70% 50%, rgba(91,91,214,0.08) 0%, transparent 60%)"
      }} />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        {/* Product mockup */}
        <motion.div variants={slideInLeft} initial="hidden" animate="visible">
          <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>remarkably.ai — Essay Grader</span>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>Class Name</p>
                  <div className="h-5 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "80%" }} />
                </div>
                <div className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>Assignment Name</p>
                  <div className="h-5 rounded" style={{ background: "rgba(255,255,255,0.07)", width: "70%" }} />
                </div>
              </div>
              <div className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>Essay Type</p>
                <div className="flex flex-wrap gap-1">
                  {["Descriptive","Narrative","Argumentative","Persuasive","Analytical"].map((t,i) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs"
                      style={{ background: i === 1 ? "var(--color-primary)" : "rgba(255,255,255,0.06)", color: i === 1 ? "white" : "rgba(255,255,255,0.5)" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-lg p-4 border-dashed text-center"
                style={{ border: "2px dashed rgba(255,255,255,0.1)" }}>
                <p className="text-2xl mb-1">☁️</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Drag and drop essays here</p>
              </div>
              <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white animate-cta-pulse"
                style={{ background: "var(--color-primary)" }}>
                Start Grading
              </button>
            </div>
          </div>
        </motion.div>

        {/* Steps */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4">
          <motion.div variants={staggerItem} className="mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
              Product Showcase
            </span>
          </motion.div>
          <motion.div variants={staggerItem} className="mb-2">
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700, color: "white" }}>
              AI Essay Grading Assistant
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14 }}>Home Page — Setup in 3 simple steps</p>
          </motion.div>

          {[
            { n: "1", title: "Enter Assignment Details", desc: "Teachers add details about the assignment. Reflected on the Teacher Dashboard for data analysis." },
            { n: "2", title: "Set Additional Parameters", desc: "Configure grading parameters and custom instructions to match the nature of the assignment." },
            { n: "3", title: "Upload Essays", desc: "Upload PDFs named by student. The Essay Grader auto-detects student details from filenames." },
          ].map((step) => (
            <motion.div key={step.n} variants={staggerItem} className="flex gap-4 items-start rounded-xl p-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: "var(--color-primary)", color: "white" }}>
                {step.n}
              </div>
              <div>
                <p className="font-semibold mb-1" style={{ color: "white", fontSize: 15 }}>{step.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
