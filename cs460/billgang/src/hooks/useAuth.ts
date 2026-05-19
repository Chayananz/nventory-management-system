"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { subscribeAuth } from "@/services/authService";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeAuth((value) => {
      setUser(value);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, loading, isAuthenticated: Boolean(user) };
}
