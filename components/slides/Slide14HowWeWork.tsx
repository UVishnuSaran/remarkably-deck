"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const steps = [
  {
    n: "01",
    title: "Understanding Needs",
    approach: "In-depth interviews with schools/platforms to understand teacher and student habits, teaching workflows, and usage patterns.",
    results: ["Identify workflow inefficiencies", "Pinpoint pain points by subject and grade", "Produce a digital transformation diagnostic report"],
  },
  {
    n: "02",
    title: "Product Customization",
    approach: "Adjust product features and content based on needs, offering grade- and subject-specific configurations.",
    results: ["Deliver a customized product demo or prototype", "Enter pilot approval phase with school"],
  },
  {
    n: "03",
    title: "Product Trial",
    approach: "Set up pilot classes/groups, define evaluation standards and timelines, and collect feedback quickly.",
    results: ["Risk-free pilot use, enabling real-world engagement", "Collect first-hand data"],
  },
  {
    n: "04",
    title: "Training & Onboarding",
    approach: "Organize teacher training sessions, provide manuals and tutorial videos, and establish technical support channels.",
    results: ["Teachers getting familiar with technology", "Internal teacher tech capabilities improve in sync"],
  },
  {
    n: "05",
    title: "Implementation",
    approach: "Sign long-term usage agreements, integrate into school curriculum/platform modules, and provide ongoing support.",
    results: ["A sustainable teaching support system in place", "Achieve teaching efficiency and data-driven management"],
  },
];

export default function Slide14HowWeWork() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(91,91,214,0.1) 0%, transparent 65%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl w-full z-10">
        <motion.div variants={staggerItem} className="mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(91,91,214,0.15)", color: "var(--color-primary-light)", border: "1px solid rgba(91,91,214,0.3)" }}>
            Partnership
          </span>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-8">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 3.5vw, 42px)", fontWeight: 700, color: "white" }}>
            How we work with schools
          </h2>
        </motion.div>

        {/* Horizontal step flow */}
        <div className="relative">
          {/* Connector line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
            className="absolute left-0 right-0 h-px origin-left"
            style={{ background: "linear-gradient(90deg, var(--color-primary), var(--color-accent))", top: "20px" }}
          />
          <motion.div variants={staggerContainer} className="grid grid-cols-5 gap-3 relative">
            {steps.map((step, i) => (
              <motion.div key={step.n} variants={staggerItem} className="flex flex-col">
                {/* Step number bubble */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-4 relative z-10"
                  style={{
                    background: i === 0 ? "var(--color-primary)" : i === 4 ? "var(--color-accent)" : "rgba(255,255,255,0.1)",
                    color: "white",
                    border: `2px solid ${i === 0 ? "var(--color-primary)" : i === 4 ? "var(--color-accent)" : "rgba(255,255,255,0.2)"}`,
                  }}>
                  {step.n}
                </div>

                <div className="rounded-xl p-4 flex-1"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <p className="font-bold mb-2 text-sm" style={{ color: "white" }}>{step.title}</p>
                  <p className="text-xs mb-3 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{step.approach}</p>
                  <div className="space-y-1">
                    {step.results.map((r) => (
                      <p key={r} className="text-xs flex items-start gap-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        <span style={{ color: "#86EFAC" }}>✓</span> {r}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
