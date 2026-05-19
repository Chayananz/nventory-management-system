"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ReceiptData } from "@/types/receipt";

export function ReceiptEditor({ receipt, onChange, onConfirm }: { receipt: ReceiptData; onChange: (receipt: ReceiptData) => void; onConfirm: () => void }) {
  const update = (patch: Partial<ReceiptData>) => onChange({ ...receipt, ...patch });
  const updateItem = (index: number, field: string, value: string) => {
    const items = receipt.items.map((item, current) => current === index ? { ...item, [field]: field.includes("price") || field === "qty" ? Number(value) : value } : item);
    update({ items, subtotal: items.reduce((sum, item) => sum + item.total_price, 0) });
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle>ตรวจและแก้ไขผลจาก AI</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input aria-label="ชื่อร้าน" value={receipt.restaurant_name} onChange={(e) => update({ restaurant_name: e.target.value })} />
          <Input aria-label="วันที่ใบเสร็จ" value={receipt.receipt_date} onChange={(e) => update({ receipt_date: e.target.value })} />
        </div>
        <div className="space-y-3">
          {receipt.items.map((item, index) => (
            <div key={item.id} className="grid gap-2 rounded-xl border border-[#E5E5E0] bg-[#F9F9F7] p-3 sm:grid-cols-[1fr_80px_100px_100px_40px]">
              <Input value={item.name} onChange={(e) => updateItem(index, "name", e.target.value)} aria-label="ชื่อรายการ" />
              <Input type="number" value={item.qty} onChange={(e) => updateItem(index, "qty", e.target.value)} aria-label="จำนวน" />
              <Input type="number" value={item.unit_price} onChange={(e) => updateItem(index, "unit_price", e.target.value)} aria-label="ราคาต่อหน่วย" />
              <Input type="number" value={item.total_price} onChange={(e) => updateItem(index, "total_price", e.target.value)} aria-label="ราคารวม" />
              <Button type="button" variant="ghost" size="icon" aria-label="ลบรายการ" onClick={() => update({ items: receipt.items.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
        </div>
        <Button type="button" variant="outline" onClick={() => update({ items: [...receipt.items, { id: `i${receipt.items.length + 1}`, name: "รายการใหม่", original_text: "manual", qty: 1, unit_price: 0, total_price: 0 }] })}>
          <Plus className="h-4 w-4" /> เพิ่มรายการ
        </Button>
        <div className="grid gap-3 sm:grid-cols-4">
          <Input type="number" value={receipt.vat} onChange={(e) => update({ vat: Number(e.target.value) })} aria-label="VAT" />
          <Input type="number" value={receipt.service_charge} onChange={(e) => update({ service_charge: Number(e.target.value) })} aria-label="Service" />
          <Input type="number" value={receipt.discount} onChange={(e) => update({ discount: Number(e.target.value) })} aria-label="Discount" />
          <Input type="number" value={receipt.total} onChange={(e) => update({ total: Number(e.target.value) })} aria-label="Total" />
        </div>
        <Button size="lg" className="w-full" onClick={onConfirm}>ยืนยันใบเสร็จและให้เพื่อนเลือก</Button>
      </CardContent>
    </Card>
  );
}
