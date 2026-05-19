export const THAI_MENU_KNOWLEDGE = `
Thai receipt and menu knowledge base for BillGang:

Common abbreviations:
- กผก. = กระเพราหมูกรอบ
- กผต. = กระเพราไก่ไข่ดาว
- กพม. = กระเพราหมู
- ขจป. = ข้าวจานเปียก
- ขผง. = ข้าวผัดกุ้ง
- ตยก. = ต้มยำกุ้ง
- ชย. = ชาเย็น / ชาไทยเย็น
- กฟ. = กาแฟเย็น
- น้ำป. = น้ำเปล่า
- พิเศษ = เพิ่มปริมาณอาหาร ให้คงชื่อเมนูเต็มและราคาตามใบเสร็จ

Chain restaurant hints:
- MK: Suki, Roasted Duck, Jade noodle, Tea refill, Dim sum. Service charge is often 10%.
- Sukiya: Gyudon, Ontama, Miso soup, Karaage. VAT can be included; infer explicit VAT only when printed.
- After You: Shibuya Honey Toast, Kakigori, Frappe, Americano. Discounts may appear as coupon/promotion lines.

Thai receipt patterns:
- VAT labels: VAT, V.A.T., ภาษีมูลค่าเพิ่ม, ภาษี 7%, VAT INCLUDED.
- Service labels: Service Charge, SC, SVC, ค่าบริการ 10%.
- Discounts: Discount, Promotion, Coupon, ส่วนลด, โปร, member discount.
- Ignore payment method lines, change/cash/card approval lines, queue numbers, and tax ID lines.
- Preserve original OCR text in original_text and expand abbreviations in name.
`;
