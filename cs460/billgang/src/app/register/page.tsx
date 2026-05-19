import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { AuthForm } from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-md px-6 py-20">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-black text-[#1A1A1A]">สมัครสมาชิก</h1>
          <p className="text-sm text-[#888]">สร้างบัญชีเพื่อใช้ Party Code และบันทึกสมาชิกในห้อง</p>
        </div>
        <Suspense>
          <AuthForm mode="register" />
        </Suspense>
      </section>
    </AppShell>
  );
}
