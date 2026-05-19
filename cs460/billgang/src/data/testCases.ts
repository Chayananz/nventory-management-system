import type { ReceiptData } from "@/types/receipt";

export const validationTestCases: { id: string; name: string; input: string; expected: Partial<ReceiptData>; successCriteria: string }[] = [
  { id: "TC1", name: "ใบเสร็จร้านอาหารตามสั่งเขียนมือ", input: "กผก. 65, กผต. 60, ชาไทย 2x25", expected: { restaurant_name: "ร้านอาหารตามสั่ง", total: 175 }, successCriteria: "อ่านรายการหลักครบ 3 รายการและขยายคำย่อไทยถูกต้องอย่างน้อย 90%" },
  { id: "TC2", name: "ใบเสร็จ MK/Sukiya chain", input: "MK receipt with service 10% and VAT 7%", expected: { restaurant_name: "MK Restaurants", vat_rate: 0.07, service_rate: 0.1 }, successCriteria: "แยก service charge กับ VAT ออกจากรายการอาหารได้ถูกต้อง" },
  { id: "TC3", name: "ใบเสร็จคาเฟ่ After You", input: "After You with toast, kakigori, discount coupon", expected: { restaurant_name: "After You", discount: 50 }, successCriteria: "ตรวจจับส่วนลดและไม่คิดเป็นรายการอาหาร" },
  { id: "TC4", name: "Street food thermal printer", input: "Small thermal receipt, low contrast", expected: { currency: "THB" }, successCriteria: "ดึงรายการอาหารได้แม้ layout ไม่เป็นตาราง" },
  { id: "TC5", name: "ใบเสร็จมีส่วนลด", input: "Subtotal, promotion discount, final total", expected: { discount: 50 }, successCriteria: "ยอดรวมหลังส่วนลดตรงกับใบเสร็จ ±1 บาท" },
];
