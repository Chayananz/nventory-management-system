"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Copy, ScanLine } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { InviteQR } from "@/components/InviteQR";
import { MemberList } from "@/components/MemberList";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useRoom } from "@/hooks/useRoom";
import { useMembers } from "@/hooks/useMembers";
import { joinRoom } from "@/services/memberService";

export default function RoomPage() {
  const params = useParams<{ code: string }>();
  const search = useSearchParams();
  const code = params.code.toUpperCase();
  const { user, loading: authLoading } = useRequireAuth();
  const { room, loading } = useRoom(code);
  const { members } = useMembers(code);
  const [name, setName] = useState(user?.displayName ?? "");
  const [joinError, setJoinError] = useState("");
  const inviteUrl = useMemo(() => `${window.location.origin}/room/${code}?action=join`, [code]);

  if (authLoading || !user || loading) return <AppShell><LoadingSpinner /></AppShell>;
  const currentMember = members.some((member) => member.userId === user.uid);

  return (
    <AppShell>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-12 md:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black text-[#1A1A1A]">ห้อง BillGang</h1>
            <p className="mt-1 text-sm text-[#888]">แชร์รหัสห้องให้เพื่อนเข้าร่วม</p>
          </div>
          <Card>
            <CardContent className="space-y-5 p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl bg-[#F5F5F0] px-6 py-3 text-4xl font-black tracking-widest text-[#1A1A1A]">
                  {code}
                </div>
                <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </Button>
              </div>
              {!room && (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  ไม่พบ Party Code นี้ กรุณาตรวจสอบรหัสจากเพื่อนอีกครั้ง
                </p>
              )}
              {room && (search.get("action") === "join" || !currentMember) && (
                <form
                  className="flex gap-2"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    setJoinError("");
                    if (!name.trim()) return;
                    try {
                      await joinRoom(code, name.trim());
                    } catch (error) {
                      setJoinError(error instanceof Error ? error.message : "ไม่สามารถเข้าร่วมห้องได้");
                    }
                  }}
                >
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ชื่อของคุณ" />
                  <Button type="submit">เข้าร่วม</Button>
                </form>
              )}
              {joinError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{joinError}</p>}
              <div className="flex flex-wrap gap-2 pt-1">
                <Button asChild>
                  <Link href={room && currentMember ? `/room/${code}/scan` : "#"} aria-disabled={!room || !currentMember} className={!room || !currentMember ? "pointer-events-none opacity-40" : ""}>
                    <ScanLine className="h-4 w-4" /> เริ่มสแกน
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={room && currentMember ? `/room/${code}/select` : "#"} aria-disabled={!room || !currentMember} className={!room || !currentMember ? "pointer-events-none opacity-40" : ""}>เลือกเมนู</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={room && currentMember ? `/room/${code}/summary` : "#"} aria-disabled={!room || !currentMember} className={!room || !currentMember ? "pointer-events-none opacity-40" : ""}>สรุปยอด</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
          <MemberList members={members} />
        </div>
        <Card>
          <CardHeader><CardTitle>Invite QR</CardTitle></CardHeader>
          <CardContent className="flex justify-center pb-7">
            <InviteQR url={inviteUrl} />
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
