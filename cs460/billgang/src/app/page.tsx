import Link from "next/link";
import { ArrowRight, Bot, QrCode, ReceiptText, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { JoinPartyCard } from "@/components/JoinPartyCard";
import { APP_TAGLINE } from "@/lib/constants";

export default function Home() {
  return (
    <AppShell>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <div className="max-w-2xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E0] bg-white px-4 py-1.5 text-xs font-medium text-[#888]">
            <Bot className="h-3.5 w-3.5" />
            AI Receipt Splitter · CS460
          </div>
          <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-[#1A1A1A] sm:text-6xl">
            หารบิลร้านอาหาร<br />กับเพื่อนแบบแฟร์
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-[#888]">
            {APP_TAGLINE} อ่านใบเสร็จด้วย Claude, เลือกรายการแบบ real-time, แล้วสร้าง QR PromptPay ให้โอนยอดตรงคน
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/create">สร้างห้อง <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#join">เข้าร่วมห้อง</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#E5E5E0] bg-white">
        <div className="mx-auto max-w-5xl px-6 md:grid md:grid-cols-3 md:divide-x md:divide-[#E5E5E0]">
          {[
            ["10–15 นาที", "เวลาคำนวณแบบเดิม"],
            ["< 1 นาที", "เป้าหมายหลังใช้ BillGang"],
            ["100%", "สูตรคำนวณ VAT/Service ตรวจสอบได้"],
          ].map(([value, label]) => (
            <div key={value} className="border-b border-[#E5E5E0] px-2 py-10 last:border-b-0 md:border-b-0 md:px-10">
              <div className="text-3xl font-black text-[#1A1A1A]">{value}</div>
              <div className="mt-1.5 text-sm text-[#888]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-12 space-y-2">
          <h2 className="text-2xl font-black text-[#1A1A1A]">วิธีการทำงาน</h2>
          <p className="text-sm text-[#888]">สามขั้นตอนง่าย ๆ ไม่ถึงนาที</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [ReceiptText, "สแกนใบเสร็จ", "AI อ่านชื่อร้าน รายการ VAT Service และส่วนลด"],
            [Users, "เพื่อนเลือกเมนู", "แต่ละคนเลือกเฉพาะรายการที่ตัวเองกิน ระบบคิดยอดที่รับผิดชอบให้ทันที"],
            [QrCode, "สรุปพร้อมโอน", "สร้างยอดรายคนและ QR PromptPay อัตโนมัติ"],
          ].map(([Icon, title, text], i) => (
            <Card key={String(title)}>
              <CardContent className="space-y-4 p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F0]">
                  <Icon className="h-5 w-5 text-[#1A1A1A]" />
                </div>
                <div>
                  <div className="mb-0.5 text-xs font-semibold text-[#BBB]">0{i + 1}</div>
                  <h3 className="text-base font-bold text-[#1A1A1A]">{String(title)}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#888]">{String(text)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Join */}
      <section id="join" className="mx-auto max-w-xl px-6 pb-24">
        <JoinPartyCard />
      </section>

      <footer className="border-t border-[#E5E5E0] py-8 text-center text-sm text-[#AAA]">
        <Link href="/metrics" className="font-medium transition-colors hover:text-[#1A1A1A]">Metrics</Link>
      </footer>
    </AppShell>
  );
}
