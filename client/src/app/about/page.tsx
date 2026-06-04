"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Terminal, Eye, Heart, Cpu, FileCheck } from "lucide-react";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-4xl mx-auto"
    >
      <div className="border-b border-cyber-cyan/20 pb-4">
        <h1 className="font-mono text-3xl font-extrabold text-white tracking-widest uppercase flex items-center gap-2">
          <Terminal className="text-cyber-cyan" />
          SYSTEM PROFILE
        </h1>
        <p className="text-xs text-gray-500 font-mono mt-1">
          NEXUSCYBER HUB // CORE PROFILE AND PROTOCOLS
        </p>
      </div>

      {/* Main Description */}
      <section className="glass-panel p-6 rounded border-white/5 space-y-4">
        <h2 className="font-mono text-base font-bold text-cyber-cyan uppercase">
          Mission & Sandbox Statement
        </h2>
        <p className="text-xs font-mono text-gray-300 leading-relaxed">
          NexusCyber Hub is a unified developer center and security auditing console designed to streamline routine coding utilities, evaluate website parameters, and share configuration files.
        </p>
        <p className="text-xs font-mono text-gray-300 leading-relaxed">
          We operate strictly under administrative sandbox rules. Offensive exploitation components (e.g. active scanner payloads, brute-forcing scripts, DDoS utilities) are prohibited. All DNS lookups and HTTP checks are made via server-side secure nodes with audit logging protocols to prevent misuse.
        </p>
      </section>

      {/* Grid of Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded border-cyber-cyan/10">
          <Cpu className="text-cyber-cyan mb-3 w-6 h-6" />
          <h3 className="font-mono text-sm font-bold text-white mb-2">Futuristic UI</h3>
          <p className="text-[11px] text-gray-400 font-mono leading-relaxed">
            Responsive design combining dark background variables, custom glassmorphism panels, and neon state indicators.
          </p>
        </div>
        <div className="glass-panel p-5 rounded border-cyber-magenta/10">
          <ShieldAlert className="text-cyber-magenta mb-3 w-6 h-6" />
          <h3 className="font-mono text-sm font-bold text-white mb-2">Security Auditing</h3>
          <p className="text-[11px] text-gray-400 font-mono leading-relaxed">
            Quickly check standard HTTP response configurations, verify SSL certificate expiry details, and check password entropy strength.
          </p>
        </div>
        <div className="glass-panel p-5 rounded border-cyber-green/10">
          <FileCheck className="text-cyber-green mb-3 w-6 h-6" />
          <h3 className="font-mono text-sm font-bold text-white mb-2">Audit Compliance</h3>
          <p className="text-[11px] text-gray-400 font-mono leading-relaxed">
            Every user action, tool deployment, and billing transaction is archived securely in database audit logs for auditing.
          </p>
        </div>
      </section>

      {/* Compliance / Rules Warning */}
      <section className="border border-cyber-magenta/30 bg-cyber-magenta/5 rounded p-6 space-y-3">
        <h3 className="font-mono text-sm font-bold text-cyber-magenta uppercase flex items-center gap-2">
          <ShieldAlert size={16} />
          LEGAL WARNING & TERMS of SERVICE
        </h3>
        <p className="text-[11px] font-mono text-gray-400 leading-relaxed">
          The tools provided on NexusCyber Hub are for educational and authorized network testing purposes only. You must not run security header checks or WHOIS scans on targets without prior explicit written authorization. The administrators of NexusCyber Hub record all originating IP addresses and log activity detail to comply with local cyber regulations.
        </p>
      </section>
    </motion.div>
  );
}
