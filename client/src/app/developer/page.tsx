"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Code, AlignLeft, RefreshCw, Copy, Check, Shield } from "lucide-react";
import { useToast } from "../../components/Toast";

export default function DeveloperTools() {
  const { showToast } = useToast();
  const [activeSubTab, setActiveSubTab] = useState("minify");

  // Minifiers/Beautifier
  const [sourceCode, setSourceCode] = useState("");
  const [processedCode, setProcessedCode] = useState("");

  // Regex Tester
  const [regexPattern, setRegexPattern] = useState("[a-zA-Z0-9]+");
  const [regexFlags, setRegexFlags] = useState("g");
  const [regexText, setRegexText] = useState("Test string 123!");
  const [regexResult, setRegexResult] = useState<string[]>([]);

  // UUID
  const [uuidCount, setUuidCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);

  // Timestamp
  const [epochInput, setEpochInput] = useState(Math.floor(Date.now() / 1000).toString());
  const [dateOutput, setDateOutput] = useState("");
  const [dateInput, setDateInput] = useState(new Date().toISOString().substring(0, 16));
  const [epochOutput, setEpochOutput] = useState("");

  const handleMinify = (type: "html" | "css" | "js") => {
    if (!sourceCode) return showToast("Insert source code first", "warning");

    let output = "";
    if (type === "html") {
      // Remove comments, then double spaces & newlines
      output = sourceCode
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\s+/g, " ")
        .replace(/>\s+</g, "><")
        .trim();
    } else if (type === "css") {
      // Remove comments, then spaces and newlines
      output = sourceCode
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .replace(/\s*([\{\}:;])\s*/g, "$1")
        .replace(/;}/g, "}")
        .trim();
    } else {
      // basic JS minifier (remove comments, shrink double spaces)
      output = sourceCode
        .replace(/\/\*[\s\S]*?\*\//g, "") // multi line comments
        .replace(/\/\/.*/g, "") // single line comments
        .replace(/\s+/g, " ")
        .trim();
    }

    setProcessedCode(output);
    showToast(`${type.toUpperCase()} Minification complete`, "success");
  };

  const handleFormatJSON = () => {
    if (!sourceCode) return showToast("Insert JSON string first", "warning");
    try {
      const parsed = JSON.parse(sourceCode);
      setProcessedCode(JSON.stringify(parsed, null, 2));
      showToast("JSON Formatted successfully", "success");
    } catch (e: any) {
      setProcessedCode(`JSON Error: ${e.message}`);
      showToast("Invalid JSON syntax", "error");
    }
  };

  const handleBeautifyCode = () => {
    if (!sourceCode) return showToast("Insert code first", "warning");
    // Simple basic beautifier using spacing
    let formatted = sourceCode
      .replace(/\s*\{\s*/g, " {\n  ")
      .replace(/\s*;\s*/g, ";\n  ")
      .replace(/\s*\}\s*/g, "\n}\n")
      .replace(/\n\s*\n/g, "\n");
    setProcessedCode(formatted);
    showToast("Beautification applied", "success");
  };

  const handleTestRegex = () => {
    try {
      const re = new RegExp(regexPattern, regexFlags);
      const matches = regexText.match(re);
      if (matches) {
        setRegexResult(matches);
        showToast(`Found ${matches.length} matches`, "success");
      } else {
        setRegexResult([]);
        showToast("No matches found", "info");
      }
    } catch (e: any) {
      showToast(`Regex Error: ${e.message}`, "error");
    }
  };

  const handleGenerateUUID = () => {
    const arr = [];
    for (let i = 0; i < uuidCount; i++) {
      // crypto uuid fallback
      if (typeof crypto.randomUUID === "function") {
        arr.push(crypto.randomUUID());
      } else {
        // Math fallback
        arr.push(
          "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
            const r = (Math.random() * 16) | 0,
              v = c === "x" ? r : (r & 0x3) | 0x8;
            return v.toString(16);
          })
        );
      }
    }
    setUuids(arr);
    showToast(`Generated ${uuidCount} UUID(s)`, "success");
  };

  const handleConvertEpoch = () => {
    const num = parseInt(epochInput);
    if (isNaN(num)) return showToast("Invalid epoch integer", "warning");
    // Detect if ms or s
    const date = new Date(num < 99999999999 ? num * 1000 : num);
    setDateOutput(date.toUTCString() + "\nLocal: " + date.toString());
    showToast("Timestamp converted", "success");
  };

  const handleConvertDate = () => {
    const num = Date.parse(dateInput);
    if (isNaN(num)) return showToast("Invalid date string", "warning");
    setEpochOutput(`Seconds: ${Math.floor(num / 1000)}\nMilliseconds: ${num}`);
    showToast("Date resolved to Epoch ticks", "success");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Title */}
      <div className="border-b border-cyber-cyan/20 pb-4">
        <h1 className="font-mono text-3xl font-extrabold text-white tracking-widest uppercase flex items-center gap-2">
          <Code className="text-cyber-cyan" />
          DEVELOPER BOX
        </h1>
        <p className="text-xs text-gray-500 font-mono mt-1">
          NEXUSCYBER HUB // DEVELOPMENT FORMATTERS AND VALIDATORS
        </p>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-white/5 gap-4 text-xs font-mono mb-4 pb-2">
        <button
          onClick={() => setActiveSubTab("minify")}
          className={activeSubTab === "minify" ? "text-cyber-cyan font-bold" : "text-gray-500"}
        >
          MINIFIERS & FORMATTERS
        </button>
        <button
          onClick={() => setActiveSubTab("regex")}
          className={activeSubTab === "regex" ? "text-cyber-cyan font-bold" : "text-gray-500"}
        >
          REGEX TESTER
        </button>
        <button
          onClick={() => setActiveSubTab("uuid")}
          className={activeSubTab === "uuid" ? "text-cyber-cyan font-bold" : "text-gray-500"}
        >
          UUID GENERATOR
        </button>
        <button
          onClick={() => setActiveSubTab("timestamp")}
          className={activeSubTab === "timestamp" ? "text-cyber-cyan font-bold" : "text-gray-500"}
        >
          TIMESTAMP CONVERTER
        </button>
      </div>

      {/* Content tabs */}
      <div className="min-h-[400px]">
        {/* Minify & formatters */}
        {activeSubTab === "minify" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <label className="text-gray-500 block mb-1">SOURCE CODE INPUT</label>
                <textarea
                  value={sourceCode}
                  onChange={(e) => setSourceCode(e.target.value)}
                  rows={10}
                  placeholder="Paste HTML, CSS, JavaScript or JSON code here..."
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none focus:border-cyber-cyan resize-none"
                />
                {/* Minify buttons */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={() => handleMinify("html")}
                    className="py-1 px-3 bg-white/5 border border-white/10 rounded"
                  >
                    MINIFY HTML
                  </button>
                  <button
                    onClick={() => handleMinify("css")}
                    className="py-1 px-3 bg-white/5 border border-white/10 rounded"
                  >
                    MINIFY CSS
                  </button>
                  <button
                    onClick={() => handleMinify("js")}
                    className="py-1 px-3 bg-white/5 border border-white/10 rounded"
                  >
                    MINIFY JS
                  </button>
                  <button
                    onClick={handleFormatJSON}
                    className="py-1 px-3 bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan rounded"
                  >
                    FORMAT JSON
                  </button>
                  <button
                    onClick={handleBeautifyCode}
                    className="py-1 px-3 bg-cyber-green/15 border border-cyber-green/30 text-cyber-green rounded"
                  >
                    BEAUTIFY CODE
                  </button>
                </div>
              </div>

              {/* Output */}
              <div>
                <label className="text-gray-500 block mb-1">PROCESSED CODE OUTPUT</label>
                <div className="bg-black/35 border border-white/5 rounded p-3 text-gray-300 relative group h-[256px] overflow-auto select-all">
                  <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed">
                    {processedCode || "Waiting for processing outputs..."}
                  </pre>
                  {processedCode && (
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(processedCode);
                        showToast("Copied code to clipboard", "success");
                      }}
                      className="absolute top-2 right-2 p-1.5 bg-white/5 border border-white/10 rounded hover:bg-white/10"
                    >
                      <Copy size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regex Tester */}
        {activeSubTab === "regex" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase border-b border-white/5 pb-2">
              JavaScript Regex Tester
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-gray-500 block mb-1">REGEX PATTERN</label>
                    <input
                      type="text"
                      value={regexPattern}
                      onChange={(e) => setRegexPattern(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 block mb-1">FLAGS</label>
                    <input
                      type="text"
                      value={regexFlags}
                      onChange={(e) => setRegexFlags(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-500 block mb-1">TEST STRING</label>
                  <textarea
                    value={regexText}
                    onChange={(e) => setRegexText(e.target.value)}
                    rows={4}
                    className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none"
                  />
                </div>

                <button
                  onClick={handleTestRegex}
                  className="py-2 px-6 bg-cyber-cyan text-black font-bold uppercase rounded"
                >
                  TEST REGEX
                </button>
              </div>

              {/* Results */}
              <div className="bg-black/35 border border-white/5 rounded p-4 space-y-3">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">MATCH RESULTS</span>
                {regexResult.length > 0 ? (
                  <div className="space-y-2 h-44 overflow-y-auto">
                    {regexResult.map((m, idx) => (
                      <div key={idx} className="bg-black/40 border border-white/5 p-2 rounded flex justify-between">
                        <span className="text-cyber-cyan">Match [{idx}]</span>
                        <span className="text-white font-bold">{m}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-600 text-center py-8">No regex matches.</div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* UUID */}
        {activeSubTab === "uuid" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4 max-w-xl mx-auto">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase border-b border-white/5 pb-2">
              RFC 4122 UUID Generator
            </h2>
            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-gray-500 block mb-1">UUID QUANTITY</label>
                <select
                  value={uuidCount}
                  onChange={(e) => setUuidCount(parseInt(e.target.value))}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                >
                  <option value="1">1 UUID v4</option>
                  <option value="5">5 UUIDs v4</option>
                  <option value="10">10 UUIDs v4</option>
                </select>
              </div>

              <button
                onClick={handleGenerateUUID}
                className="w-full py-2.5 bg-cyber-cyan text-black font-bold uppercase rounded"
              >
                GENERATE UUIDS
              </button>

              {uuids.length > 0 && (
                <div className="bg-black/35 border border-white/5 rounded p-3 space-y-2 select-all max-h-48 overflow-y-auto">
                  {uuids.map((uuid, idx) => (
                    <div key={idx} className="text-cyber-green text-neon-green break-all leading-normal">
                      {uuid}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Timestamp */}
        {activeSubTab === "timestamp" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            {/* Epoch to Date */}
            <div className="glass-panel p-6 rounded border-white/5 space-y-4">
              <h3 className="font-bold text-sm text-cyber-cyan uppercase">EPOCH CONVERT TO DATE</h3>
              <div>
                <label className="text-gray-500 block mb-1">EPOCH TIMETICKS (SECONDS/MS)</label>
                <input
                  type="text"
                  value={epochInput}
                  onChange={(e) => setEpochInput(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                />
              </div>
              <button
                onClick={handleConvertEpoch}
                className="py-2 px-4 bg-cyber-cyan text-black font-bold rounded"
              >
                CONVERT EPOCH
              </button>
              {dateOutput && (
                <pre className="bg-black/35 border border-white/5 p-3 rounded text-[11px] leading-relaxed text-white whitespace-pre-wrap">
                  {dateOutput}
                </pre>
              )}
            </div>

            {/* Date to Epoch */}
            <div className="glass-panel p-6 rounded border-white/5 space-y-4">
              <h3 className="font-bold text-sm text-cyber-green uppercase">DATE CONVERT TO EPOCH</h3>
              <div>
                <label className="text-gray-500 block mb-1">LOCAL DATE TIME</label>
                <input
                  type="datetime-local"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white"
                />
              </div>
              <button
                onClick={handleConvertDate}
                className="py-2 px-4 bg-cyber-green text-black font-bold rounded"
              >
                CONVERT DATE
              </button>
              {epochOutput && (
                <pre className="bg-black/35 border border-white/5 p-3 rounded text-[11px] leading-relaxed text-white whitespace-pre-wrap">
                  {epochOutput}
                </pre>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
