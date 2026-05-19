"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/AppShell";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { createRoom } from "@/services/roomService";
import { joinRoom } from "@/services/memberService";
import { recordMetric } from "@/services/metricsService";
import { isThaiPromptPay } from "@/lib/utils";

const schema = z.object({
  hostName: z.string().min(2, "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร"),
  promptPay: z.string().refine(isThaiPromptPay, "กรุณากรอกเบอร์ไทยหรือเลขบัตรประชาชนที่ใช้ PromptPay"),
});

type FormValues = z.infer<typeof schema>;

export default function CreatePage() {
  const router = useRouter();
  const { user, loading } = useRequireAuth();
  const [submitError, setSubmitError] = useState("");
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { hostName: "", promptPay: "" } });

  useEffect(() => {
    if (!user?.displayName || form.getValues("hostName")) return;
    form.setValue("hostName", user.displayName);
  }, [form, user?.displayName]);

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError("");
    try {
      const room = await createRoom(values.hostName, values.promptPay);
      await joinRoom(room.roomCode, values.hostName);
      await recordMetric({ eventType: "room_created", roomCode: room.roomCode });
      router.push(`/room/${room.roomCode}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "ไม่สามารถสร้างห้องได้");
    }
  });

  if (loading || !user) return <AppShell><LoadingSpinner /></AppShell>;

  return (
    <AppShell>
      <section className="mx-auto max-w-lg px-6 py-20">
        <div className="mb-10 space-y-2">
          <h1 className="text-3xl font-black text-[#1A1A1A]">สร้างห้อง</h1>
          <p className="text-sm text-[#888]">กรอกข้อมูลเพื่อเริ่มหารบิลกับเพื่อน</p>
        </div>
        <Card>
          <CardContent className="p-8">
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-[#1A1A1A]">ชื่อ Host</Label>
                <Input {...form.register("hostName")} placeholder="เช่น บอส" />
                {form.formState.errors.hostName && (
                  <p className="text-xs text-red-500">{form.formState.errors.hostName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-[#1A1A1A]">PromptPay ของคนจ่ายก่อน</Label>
                <Input {...form.register("promptPay")} placeholder="0812345678" inputMode="numeric" />
                {form.formState.errors.promptPay && (
                  <p className="text-xs text-red-500">{form.formState.errors.promptPay.message}</p>
                )}
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "กำลังสร้าง..." : "สร้างห้อง →"}
              </Button>
              {submitError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{submitError}</p>}
            </form>
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
