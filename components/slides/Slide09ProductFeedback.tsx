"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, slideInLeft } from "@/lib/animations";

export default function Slide09ProductFeedback() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 50% 40% at 30% 50%, rgba(91,91,214,0.08) 0%, transparent 60%)"
      }} />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-4">
          <motion.div variants={staggerItem} className="mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
              Product Showcase
            </span>
          </motion.div>
          <motion.div variants={staggerItem} className="mb-2">
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700, color: "white" }}>
              Feedback Page
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14 }}>Rich, AI-generated feedback for every essay</p>
          </motion.div>

          {[
            { n: "1", title: "Grade Breakdown", desc: "Total score with subscores for Language and Content. Teachers can edit marks directly." },
            { n: "2", title: "Personalised Feedback", desc: "Summary, strengths, weaknesses, errors, and revision suggestions — all AI-generated." },
            { n: "3", title: "Labelled Essay", desc: "Word-by-word spell check with red boxes for spelling errors and blue lines for grammar." },
            { n: "4", title: "Export & Annotate", desc: "Teachers can annotate the PDF and export the graded essay with rubric attached." },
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

        {/* Feedback mockup */}
        <motion.div variants={slideInLeft} initial="hidden" animate="visible">
          <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Feedback — James Chen</span>
            </div>
            <div className="p-5 space-y-4">
              {/* Scores */}
              <div className="flex gap-4">
                {[{ label: "Total", score: "34/40" }, { label: "Language", score: "12/20" }, { label: "Content", score: "11/10" }].map((s) => (
                  <div key={s.label} className="flex-1 rounded-xl p-3 text-center"
                    style={{ background: "rgba(91,91,214,0.1)", border: "1px solid rgba(91,91,214,0.2)" }}>
                    <p className="text-lg font-bold text-white">{s.score}</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</p>
                  </div>
                ))}
              </div>
              {/* Feedback text */}
              <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-xs font-semibold mb-2" style={{ color: "var(--color-primary-light)" }}>AI Feedback</p>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                  The ideas are generally clear and understandable, particularly the depiction of the student&apos;s reasoning. The narrative follows a straightforward but relatable plot...
                </p>
              </div>
              {/* Essay preview */}
              <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Labelled Essay Preview</p>
                <div className="space-y-1">
                  {["The old lady still asked me that question.", "I tried to ignore her, pretending to be asleep."].map((line, i) => (
                    <p key={i} className="text-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>
                      {line.split(" ").map((word, wi) =>
                        wi === 3 && i === 0 ? <span key={wi} className="px-0.5 rounded" style={{ background: "rgba(239,68,68,0.3)", color: "#FCA5A5" }}>{word} </span> : word + " "
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
