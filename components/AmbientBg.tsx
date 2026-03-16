"use client";
export default function AmbientBg() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div
        className="animate-breathe absolute rounded-full"
        style={{
          width: 700, height: 700,
          background: "radial-gradient(circle, rgba(91,91,214,0.18) 0%, transparent 70%)",
          top: "-200px", left: "-150px",
        }}
      />
      <div
        className="animate-breathe-slow absolute rounded-full"
        style={{
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(224,123,84,0.12) 0%, transparent 70%)",
          bottom: "-150px", right: "-100px",
        }}
      />
      <div
        className="animate-breathe-slower absolute rounded-full"
        style={{
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(139,139,255,0.1) 0%, transparent 70%)",
          top: "40%", left: "50%",
        }}
      />
    </div>
  );
}
