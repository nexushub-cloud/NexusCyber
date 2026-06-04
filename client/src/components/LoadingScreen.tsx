"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [lines, setLines] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);

  const logs = [
    "LOG: Initializing NexusCyber Core...",
    "SEC_SCAN: Verifying memory integrity... [OK]",
    "AUTH: Decoding Handshake Protocol...",
    "NET: Connecting via secure tunneling... IP local routing initialized",
    "BYPASS: Bypassing local filters... [100%]",
    "STABLE: Socket connection resolved on port 5000",
    "SUCCESS: Decrypted authentication key hashes",
    "NexusCyber Hub: System ready. Launching terminal interface..."
  ];

  useEffect(() => {
    // Check if loaded in this session to prevent repeating for every reload if user browses a lot
    const hasLoaded = sessionStorage.getItem("nexus_loaded");
    if (hasLoaded) {
      setVisible(false);
      return;
    }

    let currentLineIndex = 0;
    const interval = setInterval(() => {
      if (currentLineIndex < logs.length) {
        setLines((prev) => [...prev, logs[currentLineIndex]]);
        currentLineIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("nexus_loaded", "true");
          setVisible(false);
        }, 800);
      }
    }, 280);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeInOut" } }}
          className="fixed inset-0 z-[99999] bg-[#030307] flex items-center justify-center font-mono p-6"
        >
          <div className="max-w-xl w-full border border-cyber-cyan/30 bg-[#06060c] p-6 rounded shadow-[0_0_30px_rgba(0,240,255,0.15)] relative overflow-hidden">
            {/* Cyber Grid pattern inside loading screen */}
            <div className="absolute inset-0 cyber-grid opacity-[0.25] pointer-events-none" />

            {/* Glowing Header */}
            <div className="flex justify-between items-center border-b border-cyber-cyan/30 pb-3 mb-4">
              <span className="text-cyber-cyan text-sm font-bold tracking-widest text-neon-cyan">
                SYSTEM DECRYPTOR V1.0.0
              </span>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-magenta opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-magenta"></span>
              </span>
            </div>

            {/* Terminal logs lines */}
            <div className="flex flex-col gap-2 h-48 overflow-y-auto text-xs scrollbar-none">
              {lines.map((line, idx) => (
                <div
                  key={idx}
                  className={`${
  line?.startsWith("SEC_SCAN") || line?.startsWith("INIT")
    ? "text-cyber-green"
    : line?.startsWith("LOG")
    ? "text-gray-400"
    : line?.startsWith("NexusCyber")
    ? "text-cyber-amber font-semibold"
    : ""
}`}
                >
                  <span className="text-gray-600 mr-2">&gt;</span>
                  {line}
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                <span>CONNECTING NODE</span>
                <span>
                  {Math.min(100, Math.floor((lines.length / logs.length) * 100))}%
                </span>
              </div>
              <div className="w-full bg-gray-900 h-2.5 rounded overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{
                    width: `${Math.min(100, (lines.length / logs.length) * 100)}%`
                  }}
                  transition={{ ease: "easeOut" }}
                  className="bg-gradient-to-r from-cyber-cyan via-cyber-green to-cyber-cyan h-full shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
