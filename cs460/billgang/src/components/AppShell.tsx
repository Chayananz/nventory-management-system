"use client";

import Link from "next/link";
import { LogOut, ReceiptText, UserRound } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { useAuth } from "@/hooks/useAuth";
import { logout } from "@/services/authService";
import { Button } from "./ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[#E5E5E0] bg-[#FDFBF7]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 text-[#1A1A1A]" aria-label="BillGang Home">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#FDFBF7]">
              <ReceiptText className="h-4 w-4" />
            </span>
            <span className="text-sm font-black tracking-tight">{APP_NAME}</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-[#888]">
            <Link href="/metrics" className="transition-colors hover:text-[#1A1A1A]">Metrics</Link>
            {!loading && user && (
              <Link href="/profile" className="hidden items-center gap-2 text-[#555] transition-colors hover:text-[#1A1A1A] sm:flex">
                <UserRound className="h-4 w-4" />
                <span className="max-w-32 truncate">{user.displayName || user.email}</span>
              </Link>
            )}
            {!loading && user ? (
              <Button variant="outline" size="sm" onClick={() => logout()}>
                <LogOut className="h-3.5 w-3.5" /> Logout
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm">
                <Link href="/login">Login</Link>
              </Button>
            )}
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
