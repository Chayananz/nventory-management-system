"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { calculateMemberBills } from "@/services/calcService";
import { formatTHB } from "@/lib/utils";
import type { Member, ItemSelection } from "@/types/member";
import type { ReceiptData } from "@/types/receipt";

export function ItemSelector({ receipt, members, currentMember, hostId, onConfirm }: { receipt: ReceiptData; members: Member[]; currentMember: Member; hostId: string; onConfirm: (selections: ItemSelection[], total: number) => void }) {
  const [selected, setSelected] = useState<Record<string, string[]>>(() => Object.fromEntries(currentMember.selections.map((s) => [s.itemId, s.shareWithMemberIds])));
  const selections = useMemo(() => Object.entries(selected).map(([itemId, shareWithMemberIds]) => ({ itemId, shareWithMemberIds })), [selected]);
  const previewMember = { ...currentMember, selections };
  const previewMembers = members.map((m) => m.id === currentMember.id ? previewMember : m);
  const total = calculateMemberBills(receipt, previewMembers, hostId).find((b) => b.memberId === currentMember.id)?.total ?? 0;

  return (
    <div className="pb-28">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {receipt.items.map((item) => {
          const checked = item.id in selected;
          const selectedBy = previewMembers.filter((member) => member.selections.some((selection) => selection.itemId === item.id));
          const itemShare = item.total_price / Math.max(selectedBy.length || 1, 1);
          return (
            <Card key={item.id} className={checked ? "border-[#1A1A1A] shadow-soft" : ""}>
              <CardContent className="space-y-4 p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <Checkbox checked={checked} onCheckedChange={(value) => {
                    setSelected((prev) => {
                      const next = { ...prev };
                      if (value) next[item.id] = [];
                      else delete next[item.id];
                      return next;
                    });
                  }} />
                  <span>
                    <span className="block font-semibold text-[#1A1A1A]">{item.name}</span>
                    <span className="text-sm text-[#888]">{item.qty} × {formatTHB(item.unit_price)} = {formatTHB(item.total_price)}</span>
                  </span>
                </label>
                <div className="rounded-xl bg-[#F5F5F0] p-3 text-xs text-[#888]">
                  <div className="flex items-center gap-2 font-semibold text-[#555]">
                    <UsersRound className="h-3.5 w-3.5" />
                    {selectedBy.length ? `${selectedBy.length} คนเลือกเมนูนี้` : "ยังไม่มีใครเลือก"}
                  </div>
                  <div className="mt-1">
                    {checked ? `ส่วนของคุณตอนนี้ ${formatTHB(itemShare)}` : "ถ้าคุณกินเมนูนี้ ให้ติ๊กเลือกเมนูนี้"}
                  </div>
                  {selectedBy.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedBy.map((member) => (
                        <span key={member.id} className="rounded-full bg-white px-2 py-1 font-medium text-[#555]">{member.name}</span>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="safe-bottom fixed inset-x-0 bottom-0 border-t border-[#E5E5E0] bg-[#FDFBF7]/95 p-4 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#888]">ยอดของฉันแบบ real-time</p>
            <p className="text-2xl font-black text-[#1A1A1A]">{formatTHB(total)}</p>
          </div>
          <Button size="lg" onClick={() => onConfirm(selections, total)}>
            <CheckCircle2 className="h-5 w-5" /> ยืนยัน
          </Button>
        </div>
      </div>
    </div>
  );
}
