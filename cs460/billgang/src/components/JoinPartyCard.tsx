"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DoorOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

export function JoinPartyCard() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [code, setCode] = useState("");
  const cleanCode = code.trim().toUpperCase();

  return (
    <Card>
      <CardContent className="space-y-5 p-8">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">เข้าร่วมห้อง</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#888]">กรอก Party Code จากเพื่อนเพื่อเข้าห้องแบบ real-time</p>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!user) {
              router.push("/login?next=/");
              return;
            }
            if (cleanCode) router.push(`/room/${cleanCode}?action=join`);
          }}
        >
          <Input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="เช่น A7K9Q2" maxLength={6} />
          <Button type="submit" disabled={loading || !cleanCode}>
            <DoorOpen className="h-4 w-4" /> เข้าร่วม
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
