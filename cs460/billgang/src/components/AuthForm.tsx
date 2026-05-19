"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { AuthError } from "firebase/auth";
import { LogIn, UserPlus } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginWithEmail, registerWithEmail } from "@/services/authService";

const authSchema = z.object({
  displayName: z.string().optional(),
  email: z.string().email("กรุณากรอกอีเมลให้ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
});

type AuthValues = z.infer<typeof authSchema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const form = useForm<AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { displayName: "", email: "", password: "" },
  });
  const isRegister = mode === "register";

  const onSubmit = form.handleSubmit(async (values) => {
    setError("");
    try {
      if (isRegister) {
        if (!values.displayName || values.displayName.trim().length < 2) {
          form.setError("displayName", { message: "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร" });
          return;
        }
        await registerWithEmail(values.email, values.password, values.displayName);
      } else {
        await loginWithEmail(values.email, values.password);
      }
      router.push(searchParams.get("next") || "/create");
      router.refresh();
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  });

  return (
    <Card>
      <CardContent className="p-8">
        <form onSubmit={onSubmit} className="space-y-5">
          {isRegister && (
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-[#1A1A1A]">ชื่อที่แสดง</Label>
              <Input {...form.register("displayName")} placeholder="เช่น บอส" autoComplete="name" />
              {form.formState.errors.displayName && <p className="text-xs text-red-500">{form.formState.errors.displayName.message}</p>}
            </div>
          )}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-[#1A1A1A]">อีเมล</Label>
            <Input {...form.register("email")} placeholder="you@example.com" autoComplete="email" inputMode="email" />
            {form.formState.errors.email && <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-[#1A1A1A]">รหัสผ่าน</Label>
            <Input {...form.register("password")} type="password" placeholder="อย่างน้อย 6 ตัวอักษร" autoComplete={isRegister ? "new-password" : "current-password"} />
            {form.formState.errors.password && <p className="text-xs text-red-500">{form.formState.errors.password.message}</p>}
          </div>
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
            {isRegister ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            {form.formState.isSubmitting ? "กำลังดำเนินการ..." : isRegister ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
          </Button>
          <p className="text-center text-sm text-[#888]">
            {isRegister ? "มีบัญชีแล้ว?" : "ยังไม่มีบัญชี?"}{" "}
            <Link className="font-semibold text-[#1A1A1A] hover:underline" href={isRegister ? `/login?next=${searchParams.get("next") ?? "/create"}` : `/register?next=${searchParams.get("next") ?? "/create"}`}>
              {isRegister ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

function getAuthErrorMessage(error: unknown) {
  const code = getFirebaseErrorCode(error);
  const message = error instanceof Error ? error.message : String(error);
  if (code === "auth/email-already-in-use") return "อีเมลนี้ถูกใช้งานแล้ว";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
  if (code === "auth/user-not-found") return "ไม่พบบัญชีผู้ใช้นี้";
  if (code === "auth/operation-not-allowed") return "ยังไม่ได้เปิด Email/Password provider ใน Firebase Authentication";
  if (code === "auth/network-request-failed") return "เชื่อมต่อ Firebase ไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตหรือ Firebase config";
  if (code === "auth/weak-password") return "รหัสผ่านไม่แข็งแรงพอ กรุณาใช้รหัสผ่านอย่างน้อย 6 ตัวอักษร";
  if (code === "permission-denied") return "สมัครสำเร็จแล้ว แต่ Firestore rules ไม่อนุญาตให้สร้างโปรไฟล์ผู้ใช้ กรุณา deploy rules ล่าสุด";
  if (message.includes("Firebase is not configured")) return "ยังไม่ได้ตั้งค่า Firebase ใน .env.local";
  return `ไม่สามารถดำเนินการได้ (${code || "unknown-error"})`;
}

function getFirebaseErrorCode(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error
    ? String((error as AuthError).code)
    : "";
}
