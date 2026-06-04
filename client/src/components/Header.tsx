"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Menu, X, Shield, Terminal, User as UserIcon, LogOut, Grid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    { name: "Gamer Zone", path: "/gamer-zone" },
    { name: "Developer", path: "/developer" },
    { name: "Security", path: "/security" },
    { name: "Knowledge", path: "/knowledge" },
    { name: "Shop", path: "/shop" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="sticky top-0 z-[100] border-b border-cyber-cyan/20 bg-cyber-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Shield className="text-cyber-cyan group-hover:text-cyber-magenta transition-colors duration-300 w-6 h-6 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.7)]" />
            <span className="font-mono font-black tracking-widest text-lg bg-gradient-to-r from-cyber-cyan via-white to-cyber-magenta bg-clip-text text-transparent group-hover:text-neon-cyan">
              NEXUSCYBER
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-1 items-center">
            {menuItems.map((item) => {
              // Hide dashboard if user is not admin/moderator
              if (item.name === "Dashboard" && (!user || (user.role !== "admin" && user.role !== "super-admin"))) {
                return null;
              }
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`px-3 py-1.5 rounded font-mono text-xs tracking-wider transition-all duration-200 border ${
                    isActive
                      ? "border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.2)] text-neon-cyan"
                      : "border-transparent text-gray-400 hover:text-white hover:border-white/10 hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Section (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/user"
                  className="flex items-center gap-2 px-3 py-1.5 rounded font-mono text-xs text-cyber-green border border-cyber-green/30 hover:border-cyber-green hover:bg-cyber-green/5 transition-all text-neon-green"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="avatar" className="w-5 h-5 rounded-full border border-cyber-green" />
                  ) : (
                    <UserIcon size={14} />
                  )}
                  <span>{user.username}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-1.5 rounded border border-cyber-magenta/20 text-cyber-magenta hover:bg-cyber-magenta/10 hover:border-cyber-magenta transition-all"
                  title="Logout"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <Link
                href="/user"
                className="px-4 py-1.5 bg-gradient-to-r from-cyber-cyan to-cyber-green text-black font-mono text-xs font-bold rounded shadow-[0_0_12px_rgba(0,240,255,0.4)] hover:shadow-[0_0_18px_rgba(0,240,255,0.7)] transition-all hover:scale-[1.03]"
              >
                ACCESS PROTOCOL
              </Link>
            )}
          </div>

          {/* Mobile burger button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-cyber-cyan/20 bg-cyber-dark/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-3 pb-4 space-y-1">
              {menuItems.map((item) => {
                if (item.name === "Dashboard" && (!user || (user.role !== "admin" && user.role !== "super-admin"))) {
                  return null;
                }
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded text-sm font-mono tracking-wide ${
                      isActive
                        ? "bg-cyber-cyan/15 text-cyber-cyan border-l-2 border-cyber-cyan"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-white/5">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/user"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded text-cyber-green border border-cyber-green/20"
                    >
                      <UserIcon size={16} />
                      <span>{user.username} (Center)</span>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2 rounded text-cyber-magenta border border-cyber-magenta/20 w-full"
                    >
                      <LogOut size={16} />
                      <span>Exit Protocol</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/user"
                    onClick={() => setIsOpen(false)}
                    className="block text-center px-4 py-2 bg-cyber-cyan text-black font-mono text-sm font-bold rounded"
                  >
                    ACCESS PROTOCOL
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
