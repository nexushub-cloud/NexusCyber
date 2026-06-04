"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Sliders, Share2, Download, Upload, Plus, Check } from "lucide-react";
import { useToast } from "../../components/Toast";

export default function GamerZone() {
  const { showToast } = useToast();

  // DPI Calculator States
  const [dpi, setDpi] = useState(800);
  const [ingameSens, setIngameSens] = useState(1.0);
  const edpi = (dpi * ingameSens).toFixed(0);

  // Sensitivity Converter States
  const [srcGame, setSrcGame] = useState("valorant");
  const [srcSens, setSrcSens] = useState("0.35");
  const [converted, setConverted] = useState<any>({});

  // Config share states
  const [configs, setConfigs] = useState([
    { id: 1, name: "S1mple CS2 Config", game: "CS2", author: "PRO_Player", dpi: 400, sens: 3.09, votes: 142 },
    { id: 2, name: "TenZ Valorant Profile", game: "Valorant", author: "SentinelsFans", dpi: 800, sens: 0.35, votes: 98 },
    { id: 3, name: "Shroud Apex Legends Setup", game: "Valorant", author: "OG_Shroud", dpi: 450, sens: 0.4, votes: 64 }
  ]);

  const [newConfigName, setNewConfigName] = useState("");
  const [newConfigGame, setNewConfigGame] = useState("Valorant");
  const [newConfigDpi, setNewConfigDpi] = useState("800");
  const [newConfigSens, setNewConfigSens] = useState("0.35");

  const convertSens = () => {
    const val = parseFloat(srcSens);
    if (isNaN(val)) return showToast("Enter a numeric sensitivity value", "warning");

    // Conversion rates based on standard gaming multipliers
    // base unit = CS2 / Apex sensitivity. Valorant = CS2 / 3.1818. Overwatch = CS2 * 3.3333.
    let baseSens = val;
    if (srcGame === "valorant") baseSens = val * 3.1818;
    else if (srcGame === "overwatch") baseSens = val / 3.3333;
    else if (srcGame === "pubg") baseSens = val / 0.05; // rough estimate

    setConverted({
      cs2: baseSens.toFixed(3),
      valorant: (baseSens / 3.1818).toFixed(3),
      overwatch: (baseSens * 3.3333).toFixed(3),
      pubg: (baseSens * 0.05).toFixed(3),
    });

    showToast("Sensitivity conversions resolved", "success");
  };

  const handleShareConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConfigName) return showToast("Enter a config name", "warning");

    const newConf = {
      id: Date.now(),
      name: newConfigName,
      game: newConfigGame,
      author: "Local_Node",
      dpi: parseInt(newConfigDpi) || 800,
      sens: parseFloat(newConfigSens) || 0.35,
      votes: 1
    };

    setConfigs([newConf, ...configs]);
    setNewConfigName("");
    showToast("Config profile shared with the network", "success");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Title */}
      <div className="border-b border-cyber-cyan/20 pb-4">
        <h1 className="font-mono text-3xl font-extrabold text-white tracking-widest uppercase flex items-center gap-2">
          <Gamepad2 className="text-cyber-cyan animate-pulse" />
          GAMER ZONE
        </h1>
        <p className="text-xs text-gray-500 font-mono mt-1">
          NEXUSCYBER HUB // CONFIG INTERFACES AND CALCULATORS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Col 1 & 2: Calculators */}
        <div className="lg:col-span-2 space-y-6">
          {/* DPI Calculator */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h2 className="font-mono text-sm font-bold text-cyber-cyan uppercase flex items-center gap-2">
              <Sliders size={16} />
              eDPI CALCULATOR
            </h2>
            <p className="text-xs text-gray-400 font-mono leading-relaxed">
              Calculate your effective DPI (eDPI) by multiplying mouse physical DPI and in-game sensitivity index.
            </p>
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <label className="text-gray-500 block mb-1">MOUSE DPI</label>
                <input
                  type="number"
                  value={dpi}
                  onChange={(e) => setDpi(parseInt(e.target.value) || 0)}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                />
              </div>
              <div>
                <label className="text-gray-500 block mb-1">IN-GAME SENSITIVITY</label>
                <input
                  type="number"
                  step="0.01"
                  value={ingameSens}
                  onChange={(e) => setIngameSens(parseFloat(e.target.value) || 0)}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white"
                />
              </div>
            </div>
            <div className="bg-black/40 border border-cyber-cyan/30 rounded p-4 text-center font-mono">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Calculated eDPI</span>
              <span className="text-3xl font-black text-cyber-cyan text-neon-cyan">{edpi}</span>
            </div>
          </motion.div>

          {/* Sensitivity Converter */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h2 className="font-mono text-sm font-bold text-cyber-green uppercase flex items-center gap-2">
              <Sliders size={16} />
              MULTIGAME SENSITIVITY CONVERTER
            </h2>
            <div className="grid grid-cols-3 gap-3 font-mono text-xs">
              <div className="col-span-2">
                <label className="text-gray-500 block mb-1">SOURCE GAME</label>
                <select
                  value={srcGame}
                  onChange={(e) => setSrcGame(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-2 text-white"
                >
                  <option value="valorant">Valorant</option>
                  <option value="cs2">CS2 / Apex Legends</option>
                  <option value="overwatch">Overwatch / CoD</option>
                  <option value="pubg">PUBG Mobile</option>
                </select>
              </div>
              <div>
                <label className="text-gray-500 block mb-1">SENS INDEX</label>
                <input
                  type="number"
                  step="0.01"
                  value={srcSens}
                  onChange={(e) => setSrcSens(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded py-2 px-2 text-white"
                />
              </div>
            </div>
            <button
              onClick={convertSens}
              className="py-2 px-6 bg-cyber-green text-black font-mono text-xs font-bold rounded shadow-[0_0_8px_rgba(0,255,102,0.2)]"
            >
              CONVERT MATRIX
            </button>

            {/* Conversion Display */}
            {Object.keys(converted).length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs pt-4 border-t border-white/5">
                <div className="bg-black/35 border border-white/5 p-2 rounded">
                  <div className="text-gray-500 text-[10px]">VALORANT</div>
                  <div className="text-white font-bold mt-1 text-sm">{converted.valorant}</div>
                </div>
                <div className="bg-black/35 border border-white/5 p-2 rounded">
                  <div className="text-gray-500 text-[10px]">CS2 / APEX</div>
                  <div className="text-white font-bold mt-1 text-sm">{converted.cs2}</div>
                </div>
                <div className="bg-black/35 border border-white/5 p-2 rounded">
                  <div className="text-gray-500 text-[10px]">OVERWATCH / COD</div>
                  <div className="text-white font-bold mt-1 text-sm">{converted.overwatch}</div>
                </div>
                <div className="bg-black/35 border border-white/5 p-2 rounded">
                  <div className="text-gray-500 text-[10px]">PUBG</div>
                  <div className="text-white font-bold mt-1 text-sm">{converted.pubg}</div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Col 3: Config Sharing */}
        <div className="lg:col-span-1 space-y-6">
          {/* Share Form */}
          <div className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h2 className="font-mono text-sm font-bold text-cyber-magenta uppercase flex items-center gap-2">
              <Share2 size={16} />
              SHARE PROFILE
            </h2>
            <form onSubmit={handleShareConfig} className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-gray-500 block mb-1">PROFILE NAME</label>
                <input
                  type="text"
                  value={newConfigName}
                  onChange={(e) => setNewConfigName(e.target.value)}
                  placeholder="e.g. Faker Sensitivity 2026"
                  className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="text-gray-500 block mb-1">GAME</label>
                  <select
                    value={newConfigGame}
                    onChange={(e) => setNewConfigGame(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                  >
                    <option value="Valorant">Valorant</option>
                    <option value="CS2">CS2</option>
                    <option value="PUBG Mobile">PUBG Mobile</option>
                    <option value="Roblox">Roblox</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-500 block mb-1">DPI</label>
                  <input
                    type="number"
                    value={newConfigDpi}
                    onChange={(e) => setNewConfigDpi(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-2 text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-cyber-magenta text-white font-bold uppercase rounded text-[11px]"
              >
                UPLOAD PROFILE
              </button>
            </form>
          </div>

          {/* Config lists */}
          <div className="glass-panel p-6 rounded border-white/5 space-y-4">
            <h3 className="font-mono text-xs font-bold tracking-widest text-gray-400 uppercase">
              POPULAR GAME PROFILES
            </h3>
            <div className="space-y-3 font-mono text-xs">
              {configs.map((conf) => (
                <div key={conf.id} className="bg-black/35 border border-white/5 p-3 rounded space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-white font-bold">{conf.name}</h4>
                      <span className="text-[9px] text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/15 px-1.5 rounded uppercase mt-1 inline-block">
                        {conf.game}
                      </span>
                    </div>
                    <button
                      onClick={() => showToast(`Config file downloaded to background logs`, "success")}
                      className="p-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 text-cyber-cyan"
                    >
                      <Download size={12} />
                    </button>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>BY: {conf.author}</span>
                    <span>DPI: {conf.dpi} &bull; SENS: {conf.sens}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
