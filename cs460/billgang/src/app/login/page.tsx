import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-md px-6 py-20">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-black text-[#1A1A1A]">เข้าสู่ระบบ</h1>
          <p className="text-sm text-[#888]">ต้องเข้าสู่ระบบก่อนสร้างหรือเข้าร่วมห้อง</p>
        </div>
        <Suspense>
          <AuthForm mode="login" />
        </Suspense>
      </section>
    </AppShell>
  );
}
