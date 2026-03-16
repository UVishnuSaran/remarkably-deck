"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const incubators = [
  "Google for Startups", "NVIDIA Inception", "MongoDB for Startups",
  "NUS Block71", "NUS Enterprise", "NUS Overseas Colleges",
  "Social Impact Catalyst", "The Hangar by NUS", "NUS Computing",
];

const awards = [
  "NUS Venture Ignition Grant",
  "Audience Favorite · NUS Social Ignition Pitch 2024",
  "Best Pitch · NUS Social Ignition Pitch 2024",
  "People's Choice · N House Pitch Night",
  "Best Pitch · NES Ground Zero 2025",
  "Runner Up · N House Pitch Night 2025",
  "Runner Up · N House Pitch Night 2024",
  "Regional Finalist · Hult Prize 2024",
  "Top 3 · NUS Student Innovation Carnival",
  "Best Pitch · NES Ground Zero 2024",
];

export default function Slide06Awards() {
  return (
    <div className="w-full h-screen flex flex-col justify-center px-16 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 70% 30%, rgba(167,139,250,0.08) 0%, transparent 60%)"
      }} />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-6xl w-full z-10">
        <motion.div variants={staggerItem} className="mb-1">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: "rgba(167,139,250,0.15)", color: "#C4B5FD", border: "1px solid rgba(167,139,250,0.3)" }}>
            Recognition
          </span>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-2">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: "white" }}>
            Incubations &amp; Awards
          </h2>
        </motion.div>
        <motion.div variants={staggerItem} className="mb-6">
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16 }}>
            Backed by top global incubators with access to <strong style={{ color: "white" }}>30+ international markets.</strong>
          </p>
        </motion.div>

        {/* Incubators */}
        <motion.div variants={staggerContainer} className="flex flex-wrap gap-2 mb-6">
          {incubators.map((name) => (
            <motion.div key={name} variants={staggerItem}
              className="px-4 py-2 rounded-xl text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
              {name}
            </motion.div>
          ))}
        </motion.div>

        {/* Awards */}
        <motion.div variants={staggerItem} className="mb-3">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Awards</p>
        </motion.div>
        <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
          {awards.map((award) => (
            <motion.div key={award} variants={staggerItem}
              className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)", color: "#F0D060" }}>
              🏆 {award}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
