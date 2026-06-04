"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import API from "../services/api";

interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'moderator' | 'admin' | 'super-admin';
  avatar?: string;
  bio?: string;
  activityLog?: any[];
  loginHistory?: any[];
}

interface AuthContextProps {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<any>;
  register: (username: string, email: string, password: string) => Promise<any>;
  logout: () => void;
  updateProfile: (bio: string, avatar: string) => Promise<any>;
  refreshUser: () => Promise<void>;
  simulateOAuth: (provider: string, email: string, name: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await API.get("/auth/me");
      setUser(res.data.user);
    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || { message: "Server connection failed" };
    }
  };

  const register = async (username: string, email: string, password: string) => {
    try {
      const res = await API.post("/auth/register", { username, email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || { message: "Server connection failed" };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateProfile = async (bio: string, avatar: string) => {
    try {
      const res = await API.put("/user/profile", { bio, avatar });
      setUser(res.data.user);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || { message: "Profile update failed" };
    }
  };

  const simulateOAuth = async (provider: string, email: string, name: string) => {
    try {
      const res = await API.post("/auth/oauth-simulator", {
        provider,
        email,
        name,
        id: Math.random().toString(36).substring(2)
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      return res.data;
    } catch (err: any) {
      throw err.response?.data || { message: "OAuth simulation failed" };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
        simulateOAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
