"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../components/Toast";
import { motion } from "framer-motion";
import { 
  User as UserIcon, Lock, Mail, Shield, ShieldAlert, Cpu, 
  Terminal, History, Key, Edit3, Chrome, Smartphone, Monitor 
} from "lucide-react";
import API from "../../services/api";

export default function UserCenter() {
  const { user, loading, login, register, logout, updateProfile, refreshUser, simulateOAuth } = useAuth();
  const { showToast } = useToast();

  // Auth Forms
  const [isRegister, setIsRegister] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Profile Edit
  const [bioInput, setBioInput] = useState("");
  const [avatarInput, setAvatarInput] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  // Password Change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  // Activity logs fetched locally
  const [logs, setLogs] = useState<any>({ loginHistory: [], activityLog: [] });

  useEffect(() => {
    if (user) {
      setBioInput(user.bio || "");
      setAvatarInput(user.avatar || "");
      fetchLogs();
    }
  }, [user]);

  const fetchLogs = async () => {
    try {
      const res = await API.get("/user/logs");
      setLogs(res.data);
    } catch (e) {
      // logs fallback
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister && !usernameInput) {
      return showToast("Please enter a username", "warning");
    }
    if (!emailInput || !passwordInput) {
      return showToast("Please fill all fields", "warning");
    }

    setAuthLoading(true);
    try {
      if (isRegister) {
        await register(usernameInput, emailInput, passwordInput);
        showToast("Access protocol initialized! Welcome to NexusCyber.", "success");
      } else {
        await login(emailInput, passwordInput);
        showToast("Credentials match! Access authorized.", "success");
      }
    } catch (err: any) {
      showToast(err.message || "Operation failed", "error");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOAuthSimulate = async (provider: string) => {
    try {
      const name = provider.toUpperCase() + " USER";
      const email = `${provider}_user_${Math.floor(1000 + Math.random() * 9000)}@nexuscyber.net`;
      await simulateOAuth(provider, email, name);
      showToast(`Authorized via Simulated ${provider} OAuth Gateway!`, "success");
    } catch (err: any) {
      showToast("OAuth Simulation gateway rejected request", "error");
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      await updateProfile(bioInput, avatarInput);
      showToast("System profile configuration updated.", "success");
    } catch (err: any) {
      showToast(err.message || "Failed to update profile", "error");
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      return showToast("Fill password forms to overwrite keys", "warning");
    }

    setPwLoading(true);
    try {
      await API.put("/user/change-password", { currentPassword, newPassword });
      showToast("Security keys updated. System secure.", "success");
      setCurrentPassword("");
      setNewPassword("");
      fetchLogs();
    } catch (err: any) {
      showToast(err.response?.data?.message || "Password change rejected", "error");
    } finally {
      setPwLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] font-mono text-xs text-cyber-cyan">
        <div className="animate-spin border-2 border-cyber-cyan border-t-transparent rounded-full h-8 w-8 mb-4"></div>
        DECRYPTING SESSION INTEGRITY...
      </div>
    );
  }

  // Not logged in: Show Auth Portal
  if (!user) {
    return (
      <div className="max-w-md mx-auto py-8">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel p-8 rounded border-cyber-cyan/30 shadow-[0_0_25px_rgba(0,240,255,0.1)] relative"
        >
          <div className="absolute top-2 right-2 text-[9px] font-mono text-gray-600">
            PORTAL SECURITY: ACTIVED
          </div>
          <div className="text-center mb-8">
            <Shield className="mx-auto text-cyber-cyan w-10 h-10 mb-2 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
            <h2 className="font-mono text-xl font-bold tracking-widest text-white uppercase">
              {isRegister ? "REGISTER CREDENTIALS" : "SECURE PORTAL ACCESS"}
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase mt-1">
              Enter network login hashcode key
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 font-mono text-xs">
            {isRegister && (
              <div>
                <label className="block text-gray-400 mb-1.5 uppercase">Username</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-2.5 text-gray-500 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded py-2 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-cyan transition-colors"
                    placeholder="e.g. cyber_ghost"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-gray-400 mb-1.5 uppercase">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-gray-500 w-4 h-4" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded py-2 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-cyan transition-colors"
                  placeholder="e.g. contact@nexuscyber.net"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 mb-1.5 uppercase">Security Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-gray-500 w-4 h-4" />
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded py-2 pl-10 pr-4 text-white focus:outline-none focus:border-cyber-cyan transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 bg-cyber-cyan text-black font-bold uppercase rounded shadow-[0_0_12px_rgba(0,240,255,0.3)] hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all disabled:opacity-50"
            >
              {authLoading ? "INITIALIZING PROTOCOL..." : isRegister ? "CREATE USER HASH" : "DECRYPT & ENTER"}
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-8 border-t border-white/15 pt-6 text-center font-mono">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest bg-[#06060c] px-3 relative -top-[34px]">
              OAuth Gateways
            </span>
            <div className="grid grid-cols-3 gap-2 mt-2 text-[10px] font-bold">
              <button
                onClick={() => handleOAuthSimulate("google")}
                className="py-2 border border-white/10 rounded hover:border-cyber-cyan hover:bg-white/5 transition-all text-white"
              >
                GOOGLE
              </button>
              <button
                onClick={() => handleOAuthSimulate("github")}
                className="py-2 border border-white/10 rounded hover:border-cyber-cyan hover:bg-white/5 transition-all text-white"
              >
                GITHUB
              </button>
              <button
                onClick={() => handleOAuthSimulate("discord")}
                className="py-2 border border-white/10 rounded hover:border-cyber-cyan hover:bg-white/5 transition-all text-white"
              >
                DISCORD
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-mono text-cyber-cyan hover:underline hover:text-neon-cyan"
            >
              {isRegister ? "Already registered? Access local login" : "No node profile? Register new hash"}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Logged in: User dashboard
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Col 1: Profile View */}
      <div className="lg:col-span-1 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 rounded text-center relative border-cyber-cyan/20"
        >
          {/* Neon role flag */}
          <div className={`absolute top-3 right-3 text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
            user.role === 'super-admin'
              ? 'border-cyber-magenta text-cyber-magenta text-neon-magenta bg-cyber-magenta/5'
              : user.role === 'admin'
              ? 'border-cyber-amber text-cyber-amber text-neon-amber bg-cyber-amber/5'
              : user.role === 'moderator'
              ? 'border-cyber-cyan text-cyber-cyan text-neon-cyan bg-cyber-cyan/5'
              : 'border-cyber-green text-cyber-green text-neon-green bg-cyber-green/5'
          }`}>
            {user.role}
          </div>

          {/* User Avatar */}
          <div className="relative inline-block mx-auto mb-4">
            <div className="w-20 h-20 rounded-full border-2 border-cyber-cyan overflow-hidden bg-black flex items-center justify-center">
              {user.avatar ? (
                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <UserIcon size={32} className="text-cyber-cyan" />
              )}
            </div>
          </div>

          <h3 className="font-mono font-black text-lg text-white">{user.username}</h3>
          <p className="font-mono text-xs text-gray-500 mt-1">{user.email}</p>
          <div className="bg-black/35 border border-white/5 rounded p-3 text-left font-mono text-xs text-gray-400 mt-4 h-24 overflow-y-auto">
            {user.bio || "This node has not configured their encrypted bio registry. Edit profile to update details."}
          </div>

          <button
            onClick={logout}
            className="w-full mt-6 py-2 border border-cyber-magenta text-cyber-magenta font-mono text-xs font-bold rounded uppercase hover:bg-cyber-magenta/10 transition-colors"
          >
            DISCONNECT NODE
          </button>
        </motion.div>

        {/* Change Password Form */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 rounded border-white/5"
        >
          <h3 className="font-mono font-bold text-sm text-cyber-cyan uppercase mb-4 flex items-center gap-1.5">
            <Key size={16} />
            OVERWRITE ENCRYPTION KEYS
          </h3>
          <form onSubmit={handleChangePassword} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-gray-500 mb-1">CURRENT PASSWORD</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white focus:outline-none focus:border-cyber-cyan"
              />
            </div>
            <div>
              <label className="block text-gray-500 mb-1">NEW PASSWORD</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded py-1.5 px-3 text-white focus:outline-none focus:border-cyber-cyan"
              />
            </div>
            <button
              type="submit"
              disabled={pwLoading}
              className="w-full py-2 bg-cyber-cyan text-black font-bold uppercase rounded text-[11px] disabled:opacity-50"
            >
              {pwLoading ? "COMMITTING KEYS..." : "COMMIT KEY CHANGE"}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Col 2 & 3: Profile Edit & Activity logs */}
      <div className="lg:col-span-2 space-y-6">
        {/* Profile Settings Edit */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded border-white/5"
        >
          <h3 className="font-mono font-bold text-sm text-cyber-green uppercase mb-4 flex items-center gap-1.5">
            <Edit3 size={16} />
            PROFILE CONFIGURATION
          </h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-gray-500 mb-1">AVATAR URL</label>
              <input
                type="text"
                value={avatarInput}
                onChange={(e) => setAvatarInput(e.target.value)}
                placeholder="https://api.dicebear.com/..."
                className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none focus:border-cyber-green"
              />
              <div className="flex gap-2 mt-2">
                <span className="text-[10px] text-gray-600">Quick presets:</span>
                <button
                  type="button"
                  onClick={() => setAvatarInput(`https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`)}
                  className="text-[9px] text-cyber-cyan underline"
                >
                  Cyber Bot
                </button>
                <button
                  type="button"
                  onClick={() => setAvatarInput(`https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.username}`)}
                  className="text-[9px] text-cyber-cyan underline"
                >
                  Retro Pixel
                </button>
              </div>
            </div>

            <div>
              <label className="block text-gray-500 mb-1">BIO REGISTRY</label>
              <textarea
                value={bioInput}
                onChange={(e) => setBioInput(e.target.value)}
                rows={3}
                placeholder="Enter some professional hacker bio info..."
                className="w-full bg-black/50 border border-white/10 rounded py-2 px-3 text-white focus:outline-none focus:border-cyber-green resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={profileLoading}
              className="py-2 px-4 bg-cyber-green text-black font-bold uppercase rounded text-[11px] disabled:opacity-50 shadow-[0_0_10px_rgba(0,255,102,0.2)] hover:shadow-[0_0_15px_rgba(0,255,102,0.4)]"
            >
              {profileLoading ? "SAVING SETTINGS..." : "SAVE PROFILE METADATA"}
            </button>
          </form>
        </motion.div>

        {/* Activity & Login Logs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded border-white/5"
        >
          <h3 className="font-mono font-bold text-sm text-cyber-cyan uppercase mb-4 flex items-center gap-1.5">
            <History size={16} />
            NODE AUDIT REGISTRY (LAST 6 OPERATIONS)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Login history */}
            <div>
              <h4 className="font-mono text-xs text-gray-500 uppercase border-b border-white/5 pb-2 mb-3">
                Session Logs
              </h4>
              <div className="space-y-3 font-mono text-[10px] max-h-56 overflow-y-auto">
                {logs.loginHistory && logs.loginHistory.length > 0 ? (
                  logs.loginHistory.slice().reverse().slice(0, 6).map((lh: any, idx: number) => (
                    <div key={idx} className="bg-black/30 border border-white/5 p-2 rounded flex justify-between items-center">
                      <div>
                        <div className="text-white flex items-center gap-1">
                          {lh.device === "Mobile" ? <Smartphone size={10} /> : <Monitor size={10} />}
                          {lh.ip}
                        </div>
                        <div className="text-gray-500 text-[9px] mt-0.5">
                          {lh.browser} &bull; {lh.city}, {lh.country}
                        </div>
                      </div>
                      <div className="text-gray-500 text-[8px]">
                        {new Date(lh.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-600 text-center py-4">No sessions archived.</div>
                )}
              </div>
            </div>

            {/* Tool Activity Logs */}
            <div>
              <h4 className="font-mono text-xs text-gray-500 uppercase border-b border-white/5 pb-2 mb-3">
                Operation Audit
              </h4>
              <div className="space-y-3 font-mono text-[10px] max-h-56 overflow-y-auto">
                {logs.activityLog && logs.activityLog.length > 0 ? (
                  logs.activityLog.slice().reverse().slice(0, 6).map((al: any, idx: number) => (
                    <div key={idx} className="bg-black/30 border border-white/5 p-2 rounded">
                      <div className="flex justify-between items-center text-cyber-cyan">
                        <span className="font-bold uppercase tracking-wider">{al.action}</span>
                        <span className="text-gray-600 text-[8px]">{new Date(al.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-gray-400 text-[9px] mt-1">{al.details || "Details omitted"}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-600 text-center py-4">No audits recorded.</div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
