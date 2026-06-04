"use client";

import Link from "next/link";
import { Shield, Terminal, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-cyber-cyan/15 bg-black/40 backdrop-blur-sm py-12 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="text-cyber-cyan w-5 h-5 filter drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]" />
              <span className="font-mono font-bold tracking-widest text-base text-white">
                NEXUSCYBER HUB
              </span>
            </Link>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed font-mono">
              The ultimate portal for cyber operations, tech analysis, and security auditing tools. All utilities are running securely on local sandboxes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-widest text-cyber-cyan mb-4 uppercase">
              Operations
            </h3>
            <ul className="space-y-2 text-xs font-mono text-gray-400">
              <li>
                <Link href="/tools" className="hover:text-cyber-cyan transition-colors">
                  Cyber Utilities
                </Link>
              </li>
              <li>
                <Link href="/developer" className="hover:text-cyber-cyan transition-colors">
                  Developer Box
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-cyber-cyan transition-colors">
                  Security Headers
                </Link>
              </li>
              <li>
                <Link href="/gamer-zone" className="hover:text-cyber-cyan transition-colors">
                  Gamer Configs
                </Link>
              </li>
            </ul>
          </div>

          {/* Security Banner */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-widest text-cyber-magenta mb-4 uppercase">
              Security Compliance
            </h3>
            <div className="border border-cyber-magenta/20 bg-cyber-magenta/5 rounded p-3 text-[10px] font-mono text-cyber-magenta/80 leading-normal">
              <Terminal className="inline-block mr-1.5 w-3.5 h-3.5" />
              All components obey sandbox principles. Offense exploits (DDoS, phishing) are blocked. Authorized security operations only.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-gray-600">
            &copy; {new Date().getFullYear()} NexusCyber Hub. All operations recorded on Audit Logs.
          </p>
          <p className="text-[10px] font-mono text-gray-600 flex items-center gap-1">
            Made with <Heart size={10} className="text-cyber-magenta fill-cyber-magenta" /> by Antigravity IDE Team
          </p>
        </div>
      </div>
    </footer>
  );
}
