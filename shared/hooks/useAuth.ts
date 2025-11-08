/**
 * Shared Authentication Hook
 * Provides authentication state and methods across all modules
 */

import { useState, useEffect, useCallback } from "react";
import type { User, AuthState } from "../types";
import { apiClient } from "../api/client";

// Mock authentication for development
const MOCK_USER: User = {
  id: "1",
  name: "Demo User",
  email: "demo@medflare.com",
  role: "doctor",
};

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          token: storedToken,
        });
        apiClient.setToken(storedToken);
      } catch (error) {
        console.error("Failed to parse stored user:", error);
      }
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      // In production, this would call the actual API
      // For now, using mock authentication
      const response = await apiClient.post<{ user: User; token: string }>(
        "/auth/login",
        { email, password }
      );

      if (response.success && response.data) {
        const { user, token } = response.data;
        setAuthState({
          user,
          isAuthenticated: true,
          token,
        });
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
        apiClient.setToken(token);
        return { success: true };
      }

      // Fallback to mock for development
      if (import.meta.env.DEV) {
        setAuthState({
          user: MOCK_USER,
          isAuthenticated: true,
          token: "mock-token",
        });
        localStorage.setItem("user", JSON.stringify(MOCK_USER));
        localStorage.setItem("token", "mock-token");
        return { success: true };
      }

      return { success: false, error: response.error || "Login failed" };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }, []);

  const logout = useCallback(() => {
    setAuthState({
      user: null,
      isAuthenticated: false,
    });
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    apiClient.setToken("");
  }, []);

  const updateUser = useCallback((user: User) => {
    setAuthState((prev) => ({
      ...prev,
      user,
    }));
    localStorage.setItem("user", JSON.stringify(user));
  }, []);

  return {
    ...authState,
    login,
    logout,
    updateUser,
  };
}

