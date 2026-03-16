"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Slide12Results() {
  return (
    <div className="w-full h-screen flex items-center px-16 md:px-24 relative">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(91,91,214,0.12) 0%, transparent 65%)"
      }} />

      <div className="max-w-6xl w-full z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem} className="mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
              Results
            </span>
          </motion.div>

          {/* Key results */}
          <motion.div variants={staggerContainer} className="flex gap-6 mb-10">
            {[
              { metric: "15 → 3 min", label: "Grading time per essay", color: "var(--color-accent)" },
              { metric: "+15%", label: "Monthly score improvement", color: "var(--color-primary-light)" },
            ].map((r) => (
              <motion.div key={r.label} variants={staggerItem}
                className="rounded-2xl px-8 py-5 flex items-center gap-5"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: r.color, whiteSpace: "nowrap" }}>{r.metric}</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{r.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={staggerItem}
              className="rounded-2xl p-6"
              style={{ background: "rgba(91,91,214,0.08)", border: "1px solid rgba(91,91,214,0.2)" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--color-primary)", color: "white" }}>ML</div>
                <div>
                  <p className="font-semibold text-white text-sm">Mrs Mavis Low</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Vice-Principal, MOE School</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed italic" style={{ color: "rgba(255,255,255,0.7)" }}>
                &ldquo;Engaging Remarkably was a strategic decision to reduce time spent on marking, allowing{" "}
                <strong style={{ color: "white" }}>teachers to focus on higher-value tasks</strong> such as lesson preparation and personalised student support. This technology empowers our teachers to teach more effectively while managing their workload stress.&rdquo;
              </p>
            </motion.div>

            <motion.div variants={staggerItem}
              className="rounded-2xl p-6"
              style={{ background: "rgba(224,123,84,0.08)", border: "1px solid rgba(224,123,84,0.2)" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--color-accent)", color: "white" }}>ET</div>
                <div>
                  <p className="font-semibold text-white text-sm">English Teacher</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>MOE School, Singapore</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed italic" style={{ color: "rgba(255,255,255,0.7)" }}>
                &ldquo;With Remarkably, I cut grading time from <strong style={{ color: "white" }}>15 minutes to 3 minutes</strong> per essay. Beyond speed, it&apos;s helped me give clearer, more meaningful feedback to support my students&apos; growth.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
