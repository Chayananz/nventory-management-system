"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, DoorOpen, Mail, Plus, ReceiptText, UserRound, UsersRound } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { getProfileSummary, type ProfileSummary } from "@/services/profileService";

export default function ProfilePage() {
  const { user, loading: authLoading } = useRequireAuth();
  const [summary, setSummary] = useState<ProfileSummary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    let mounted = true;
    getProfileSummary()
      .then((value) => {
        if (mounted) setSummary(value);
      })
      .catch((caught) => {
        if (mounted) setError(caught instanceof Error ? caught.message : "โหลดข้อมูลโปรไฟล์ไม่สำเร็จ");
      });
    return () => {
      mounted = false;
    };
  }, [user]);

  if (authLoading || !user || (!summary && !error)) return <AppShell><LoadingSpinner /></AppShell>;

  return (
    <AppShell>
      <section className="mx-auto max-w-5xl space-y-6 px-6 py-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-black text-[#1A1A1A]">โปรไฟล์</h1>
            <p className="mt-1 text-sm text-[#888]">ข้อมูลบัญชีและภาพรวมจำนวนห้องของคุณ</p>
          </div>
          <Button asChild>
            <Link href="/create"><Plus className="h-4 w-4" /> สร้างห้องใหม่</Link>
          </Button>
        </div>

        {error && <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-600">{error}</div>}

        {summary && (
          <div className="grid gap-6 md:grid-cols-[360px_1fr]">
            <Card>
              <CardHeader>
                <CardTitle>ข้อมูลผู้ใช้</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1A1A1A] text-[#FDFBF7]">
                    <UserRound className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xl font-black text-[#1A1A1A]">{summary.profile.displayName}</div>
                    <div className="text-xs text-[#AAA]">UID: {summary.profile.uid.slice(0, 10)}...</div>
                  </div>
                </div>
                <Separator />
                <ProfileLine icon={<Mail className="h-4 w-4" />} label="อีเมล" value={summary.profile.email || "-"} />
                <ProfileLine icon={<CalendarDays className="h-4 w-4" />} label="สมัครเมื่อ" value={formatDate(summary.profile.createdAt)} />
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard icon={<ReceiptText className="h-5 w-5" />} label="ห้องทั้งหมด" value={summary.stats.totalCount} />
                <StatCard icon={<Plus className="h-5 w-5" />} label="ห้องที่สร้าง" value={summary.stats.createdCount} />
                <StatCard icon={<UsersRound className="h-5 w-5" />} label="ห้องที่เข้าร่วม" value={summary.stats.joinedCount} />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>ห้องล่าสุด</CardTitle>
                </CardHeader>
                <CardContent>
                  {summary.stats.recentRooms.length ? (
                    <div className="divide-y divide-[#E5E5E0]">
                      {summary.stats.recentRooms.map((room) => (
                        <Link key={room.roomCode} href={`/room/${room.roomCode}`} className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#1A1A1A]">
                          <div className="min-w-0">
                            <div className="font-mono text-lg font-black tracking-widest text-[#1A1A1A]">{room.roomCode}</div>
                            <div className="mt-1 text-xs text-[#888]">Host: {room.hostName || "-"}</div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-[#888]">
                            <DoorOpen className="h-4 w-4" />
                            {room.status}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#F5F5F0] p-5 text-sm text-[#888]">ยังไม่มีห้อง สร้างห้องแรกเพื่อเริ่มใช้งานได้เลย</div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>
    </AppShell>
  );
}

function ProfileLine({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-[#888]">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[#AAA]">{label}</div>
        <div className="truncate text-sm font-semibold text-[#1A1A1A]">{value}</div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F0] text-[#1A1A1A]">{icon}</div>
        <div className="text-3xl font-black text-[#1A1A1A]">{value}</div>
        <div className="mt-1 text-sm text-[#888]">{label}</div>
      </CardContent>
    </Card>
  );
}

function formatDate(value: Date | null) {
  if (!value) return "-";
  return value.toLocaleDateString("th-TH", { year: "numeric", month: "short", day: "numeric" });
}
