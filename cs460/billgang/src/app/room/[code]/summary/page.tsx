"use client";

import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { BillSummary } from "@/components/BillSummary";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent } from "@/components/ui/card";
import { useMembers } from "@/hooks/useMembers";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useRoom } from "@/hooks/useRoom";
import { calculateMemberBills } from "@/services/calcService";
import { completeRoom } from "@/services/roomService";
import { recordMetric } from "@/services/metricsService";

export default function SummaryPage() {
  const params = useParams<{ code: string }>();
  const code = params.code.toUpperCase();
  const { user, loading: authLoading } = useRequireAuth();
  const { room, loading } = useRoom(code);
  const { members } = useMembers(code);
  const bills = useMemo(() => room?.receipt ? calculateMemberBills(room.receipt, members, room.hostId) : [], [room?.receipt, room?.hostId, members]);

  useEffect(() => {
    if (!room?.receipt || room.status === "completed") return;
    completeRoom(code)
      .then(() => recordMetric({ eventType: "session_completed", roomCode: code, memberCount: members.length, itemCount: room.receipt?.items.length ?? 0 }))
      .catch((error) => console.error(JSON.stringify({ scope: "completeRoom", error: String(error) })));
  }, [code, members.length, room?.receipt, room?.status]);

  if (authLoading || !user || loading) return <AppShell><LoadingSpinner /></AppShell>;
  if (!room?.receipt) return (
    <AppShell>
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Card><CardContent className="p-7 text-sm text-[#888]">ยังไม่มีข้อมูลสรุป</CardContent></Card>
      </section>
    </AppShell>
  );

  return (
    <AppShell>
      <section className="mx-auto max-w-5xl space-y-6 px-6 py-12">
        <div>
          <h1 className="text-3xl font-black text-[#1A1A1A]">สรุปยอดและ QR PromptPay</h1>
          <p className="mt-1 text-sm text-[#888]">คลิกเปิด QR ของแต่ละคนเพื่อโอนเข้าบัญชี host</p>
        </div>
        <BillSummary bills={bills} promptPayId={room.hostPromptPayId} roomCode={code} />
      </section>
    </AppShell>
  );
}
