import type { ReceiptData } from "@/types/receipt";

export const APP_NAME = "BillGang";
export const APP_TAGLINE = "หารบิลกับเพื่อนให้แฟร์ในไม่ถึงหนึ่งนาที";
export const THEME = {
  primary: "#FF6B35",
  secondary: "#F7C59F",
  background: "#FFF8F0",
  success: "#10B981",
};

export const DEFAULT_PROMPTPAY_ID = "0812345678";

export const SAMPLE_RECEIPTS: ReceiptData[] = [
  {
    restaurant_name: "MK Restaurants",
    receipt_date: "2026-05-18",
    items: [
      { id: "i1", name: "ชุดสุกี้หมู", original_text: "MK Suki Pork Set", qty: 1, unit_price: 299, total_price: 299 },
      { id: "i2", name: "เป็ดย่างจานเล็ก", original_text: "Roasted Duck S", qty: 1, unit_price: 189, total_price: 189 },
      { id: "i3", name: "น้ำชารีฟิล", original_text: "Tea Refill", qty: 2, unit_price: 35, total_price: 70 },
    ],
    subtotal: 558,
    vat: 39.06,
    vat_rate: 0.07,
    service_charge: 55.8,
    service_rate: 0.1,
    discount: 0,
    total: 652.86,
    currency: "THB",
    confidence_score: 0.96,
  },
  {
    restaurant_name: "ร้านป้าส้มตามสั่ง",
    receipt_date: "2026-05-18",
    items: [
      { id: "i1", name: "กระเพราหมูกรอบ", original_text: "กผก.", qty: 1, unit_price: 65, total_price: 65 },
      { id: "i2", name: "กระเพราไก่ไข่ดาว", original_text: "กผต.", qty: 1, unit_price: 60, total_price: 60 },
      { id: "i3", name: "ชาไทยเย็น", original_text: "ชาไทย", qty: 2, unit_price: 25, total_price: 50 },
    ],
    subtotal: 175,
    vat: 0,
    vat_rate: 0,
    service_charge: 0,
    service_rate: 0,
    discount: 0,
    total: 175,
    currency: "THB",
    confidence_score: 0.9,
  },
  {
    restaurant_name: "After You",
    receipt_date: "2026-05-18",
    items: [
      { id: "i1", name: "ชิบูย่าฮันนี่โทสต์", original_text: "Shibuya Honey Toast", qty: 1, unit_price: 235, total_price: 235 },
      { id: "i2", name: "ชาไทยคากิโกริ", original_text: "Thai Tea Kakigori", qty: 1, unit_price: 285, total_price: 285 },
      { id: "i3", name: "อเมริกาโน่เย็น", original_text: "Iced Americano", qty: 2, unit_price: 95, total_price: 190 },
    ],
    subtotal: 710,
    vat: 49.7,
    vat_rate: 0.07,
    service_charge: 0,
    service_rate: 0,
    discount: 50,
    total: 709.7,
    currency: "THB",
    confidence_score: 0.94,
  },
];

export const DEMO_MEMBERS = ["มิน", "บอส", "พลอย", "เจ"];
