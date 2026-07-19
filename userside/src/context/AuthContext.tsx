"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import nhost from "@/lib/nhost";
import toast from "react-hot-toast";

interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  googleLogin: () => Promise<void>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Sync Nhost auth state
  useEffect(() => {
    const nhostUser = nhost.auth.getUser();
    if (nhostUser) {
      setUser({
        id: nhostUser.id,
        name: nhostUser.displayName || nhostUser.email?.split("@")[0] || "User",
        email: nhostUser.email || "",
        avatarUrl: nhostUser.avatarUrl,
      });
    }
    setIsLoading(false);

    // Listen for auth state changes
    const unsubscribe = nhost.auth.onAuthStateChanged((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          name: session.user.displayName || session.user.email?.split("@")[0] || "User",
          email: session.user.email || "",
          avatarUrl: session.user.avatarUrl,
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    const result = await nhost.auth.signIn({ email, password: pass });
    setIsLoading(false);

    if (result.error) {
      toast.error(result.error.message || "Login failed");
      throw new Error(result.error.message);
    }

    toast.success("Successfully logged in!");
    router.push("/");
  };

  const register = async (name: string, email: string, pass: string) => {
    setIsLoading(true);
    const result = await nhost.auth.signUp({
      email,
      password: pass,
      options: {
        displayName: name,
      },
    });
    setIsLoading(false);

    if (result.error) {
      toast.error(result.error.message || "Registration failed");
      throw new Error(result.error.message);
    }

    toast.success("Account created! Please verify your email.");
    router.push("/");
  };

  const googleLogin = async () => {
    await nhost.auth.signIn({ provider: "google" });
  };

  const logout = async () => {
    await nhost.auth.signOut();
    setUser(null);
    toast.success("Logged out successfully");
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        googleLogin,
        isLoading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
