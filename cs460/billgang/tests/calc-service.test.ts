import { describe, expect, it } from "vitest";
import { calculateMemberBills } from "@/services/calcService";
import type { Member } from "@/types/member";
import type { ReceiptData } from "@/types/receipt";

const receipt: ReceiptData = {
  restaurant_name: "Test",
  receipt_date: "2026-05-18",
  items: [
    { id: "i1", name: "A", original_text: "A", qty: 1, unit_price: 100, total_price: 100 },
    { id: "i2", name: "B", original_text: "B", qty: 1, unit_price: 200, total_price: 200 },
  ],
  subtotal: 300,
  vat: 21,
  vat_rate: 0.07,
  service_charge: 30,
  service_rate: 0.1,
  discount: 0,
  total: 351,
  currency: "THB",
  confidence_score: 1,
};

describe("calculateMemberBills", () => {
  it("keeps unclaimed total with host and charges guests only for selected items", () => {
    const members: Member[] = [
      { id: "host", userId: "host", name: "Host", joinedAt: null, confirmedAt: null, finalAmount: null, selections: [] },
      { id: "m1", userId: "m1", name: "A", joinedAt: null, confirmedAt: null, finalAmount: null, selections: [{ itemId: "i2", shareWithMemberIds: [] }] },
    ];
    const bills = calculateMemberBills(receipt, members, "host");
    expect(bills.find((bill) => bill.memberId === "m1")?.total).toBe(234);
    expect(bills.find((bill) => bill.memberId === "host")?.total).toBe(117);
  });

  it("splits the same selected item between everyone who selected it", () => {
    const members: Member[] = [
      { id: "host", userId: "host", name: "Host", joinedAt: null, confirmedAt: null, finalAmount: null, selections: [] },
      { id: "m1", userId: "m1", name: "A", joinedAt: null, confirmedAt: null, finalAmount: null, selections: [{ itemId: "i2", shareWithMemberIds: [] }] },
      { id: "m2", userId: "m2", name: "B", joinedAt: null, confirmedAt: null, finalAmount: null, selections: [{ itemId: "i2", shareWithMemberIds: [] }] },
    ];
    const bills = calculateMemberBills(receipt, members, "host");
    expect(bills.find((bill) => bill.memberId === "m1")?.total).toBe(117);
    expect(bills.find((bill) => bill.memberId === "m2")?.total).toBe(117);
    expect(bills.find((bill) => bill.memberId === "host")?.total).toBe(117);
  });
});
