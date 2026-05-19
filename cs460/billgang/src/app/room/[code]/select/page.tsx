"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ItemSelector } from "@/components/ItemSelector";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent } from "@/components/ui/card";
import { useMembers } from "@/hooks/useMembers";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useRoom } from "@/hooks/useRoom";
import { saveSelections } from "@/services/memberService";

export default function SelectPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = params.code.toUpperCase();
  const { user, loading: authLoading } = useRequireAuth();
  const { room, loading } = useRoom(code);
  const { members } = useMembers(code);
  const currentMember = useMemo(() => members.find((member) => member.userId === user?.uid) ?? null, [members, user?.uid]);

  if (authLoading || !user || loading) return <AppShell><LoadingSpinner /></AppShell>;
  if (!room?.receipt) return (
    <AppShell>
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Card><CardContent className="p-7 text-sm text-[#888]">ยังไม่มีใบเสร็จ กรุณาให้ host สแกนก่อน</CardContent></Card>
      </section>
    </AppShell>
  );
  if (!currentMember) return (
    <AppShell>
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Card><CardContent className="p-7 text-sm text-[#888]">กรุณาเข้าร่วมห้องก่อนเลือกเมนู</CardContent></Card>
      </section>
    </AppShell>
  );
  const confirmed = members.filter((m) => m.confirmedAt).length;

  return (
    <AppShell>
      <section className="mx-auto max-w-5xl space-y-6 px-6 py-12">
        <div>
          <h1 className="text-3xl font-black text-[#1A1A1A]">เลือกรายการที่คุณสั่ง</h1>
          <p className="mt-1 text-sm text-[#888]">{confirmed}/{members.length} คนเลือกเสร็จแล้ว</p>
        </div>
        <ItemSelector
          receipt={room.receipt}
          members={members}
          currentMember={currentMember}
          hostId={room.hostId}
          onConfirm={async (selections, total) => {
            await saveSelections(code, currentMember.id, selections, total);
            router.push(`/room/${code}/summary`);
          }}
        />
      </section>
    </AppShell>
  );
}
