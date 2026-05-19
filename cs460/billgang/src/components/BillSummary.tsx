"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { ImageDown, QrCode, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PromptPayQR } from "@/components/PromptPayQR";
import { buildLineSummary, type MemberBill } from "@/services/calcService";
import { formatTHB } from "@/lib/utils";

export function BillSummary({ bills, promptPayId, roomCode }: { bills: MemberBill[]; promptPayId: string; roomCode: string }) {
  const [active, setActive] = useState<MemberBill | null>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  async function exportImage() {
    if (!captureRef.current) return;
    const canvas = await html2canvas(captureRef.current);
    const link = document.createElement("a");
    link.download = `billgang-${roomCode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="space-y-4">
      <div ref={captureRef} className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5F5F0]">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">สมาชิก</th>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">อาหาร</th>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">VAT</th>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">Service</th>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">รวม</th>
              <th className="px-4 py-3 text-xs font-semibold text-[#888]">QR</th>
            </tr>
          </thead>
          <tbody>
            {[...bills].sort((a, b) => b.total - a.total).map((bill) => (
              <tr key={bill.memberId} className="border-t border-[#F0F0EC]">
                <td className="px-4 py-3 font-semibold text-[#1A1A1A]">
                  {bill.name}
                  {bill.isHost && <span className="ml-2 rounded-full bg-[#F5F5F0] px-2 py-1 text-[10px] font-bold text-[#888]">Host เหลือรับผิดชอบ</span>}
                </td>
                <td className="px-4 py-3 text-[#555]">{formatTHB(bill.food)}</td>
                <td className="px-4 py-3 text-[#555]">{formatTHB(bill.vat)}</td>
                <td className="px-4 py-3 text-[#555]">{formatTHB(bill.service)}</td>
                <td className="px-4 py-3 font-black text-[#1A1A1A]">{formatTHB(bill.total)}</td>
                <td className="p-3">
                  {bill.isHost ? (
                    <span className="text-xs text-[#AAA]">-</span>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => setActive(bill)}><QrCode className="h-4 w-4" /> เปิด</Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => navigator.clipboard.writeText(buildLineSummary(bills, roomCode))}><Copy className="h-4 w-4" /> Copy ข้อความสรุป</Button>
        <Button variant="outline" onClick={exportImage}><ImageDown className="h-4 w-4" /> บันทึกเป็นรูปภาพ</Button>
      </div>
      <Dialog open={Boolean(active)} onOpenChange={() => setActive(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>QR สำหรับ {active?.name}</DialogTitle></DialogHeader>
          {active && <PromptPayQR promptPayId={promptPayId} amount={active.total} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
