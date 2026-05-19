import type { Member } from "@/types/member";
import type { ReceiptData } from "@/types/receipt";

export type MemberBill = {
  memberId: string;
  name: string;
  isHost: boolean;
  food: number;
  vat: number;
  service: number;
  discount: number;
  total: number;
  items: { itemId: string; name: string; amount: number }[];
};

export function calculateMemberBills(receipt: ReceiptData, members: Member[], hostId = members[0]?.id): MemberBill[] {
  const subtotal = receipt.items.reduce((sum, item) => sum + item.total_price, 0) || receipt.subtotal || 1;
  const grandTotal = receipt.total || subtotal + receipt.vat + receipt.service_charge - receipt.discount;
  const hostMember = members.find((member) => member.id === hostId || member.userId === hostId) ?? members[0] ?? null;
  const base = members.map((member) => ({
    memberId: member.id,
    name: member.name,
    isHost: Boolean(hostMember && member.id === hostMember.id),
    food: 0,
    vat: 0,
    service: 0,
    discount: 0,
    total: 0,
    items: [] as { itemId: string; name: string; amount: number }[],
  }));

  for (const item of receipt.items) {
    const eaters = new Set<string>();
    for (const member of members) {
      if (member.selections.some((selection) => selection.itemId === item.id)) {
        eaters.add(member.id);
      }
    }
    if (eaters.size === 0 && hostMember) eaters.add(hostMember.id);
    const share = item.total_price / Math.max(eaters.size, 1);
    for (const memberId of eaters) {
      const bill = base.find((entry) => entry.memberId === memberId);
      if (bill) {
        bill.food += share;
        bill.items.push({ itemId: item.id, name: item.name, amount: share });
      }
    }
  }

  for (const bill of base) {
    const ratio = bill.food / subtotal;
    bill.vat = receipt.vat * ratio;
    bill.service = receipt.service_charge * ratio;
    bill.discount = receipt.discount * ratio;
    bill.total = roundMoney(bill.food + bill.vat + bill.service - bill.discount);
    bill.food = roundMoney(bill.food);
    bill.vat = roundMoney(bill.vat);
    bill.service = roundMoney(bill.service);
    bill.discount = roundMoney(bill.discount);
  }

  const hostBill = base.find((bill) => bill.isHost);
  if (hostBill) {
    const guestBills = base.filter((bill) => !bill.isHost);
    hostBill.food = roundMoney(subtotal - guestBills.reduce((sum, bill) => sum + bill.food, 0));
    hostBill.vat = roundMoney(receipt.vat - guestBills.reduce((sum, bill) => sum + bill.vat, 0));
    hostBill.service = roundMoney(receipt.service_charge - guestBills.reduce((sum, bill) => sum + bill.service, 0));
    hostBill.discount = roundMoney(receipt.discount - guestBills.reduce((sum, bill) => sum + bill.discount, 0));
    hostBill.total = roundMoney(grandTotal - guestBills.reduce((sum, bill) => sum + bill.total, 0));
  }

  return base;
}

export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function buildLineSummary(bills: MemberBill[], roomCode: string) {
  return [
    `BillGang ห้อง ${roomCode}`,
    ...bills.map((bill) => `${bill.name}: ${bill.total.toFixed(2)} บาท`),
    "โอนแล้วส่งสลิปในกลุ่มได้เลย ขอบคุณครับ",
  ].join("\n");
}
