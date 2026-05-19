# BillGang Test Plan

## Test Case 1: ใบเสร็จร้านอาหารตามสั่งเขียนมือ

- Input: กผก. 65, กผต. 60, ชาไทย 2x25
- Expected output: กระเพราหมูกรอบ, กระเพราไก่ไข่ดาว, ชาไทยเย็น, total 175
- Success criteria: รายการถูกต้อง 3/3 และขยายคำย่อถูกต้อง

## Test Case 2: ใบเสร็จ MK/Sukiya

- Input: chain receipt ที่มี service charge 10% และ VAT 7%
- Expected output: แยกรายการอาหาร, VAT, service charge และยอดรวม
- Success criteria: total error ไม่เกิน 1 บาท

## Test Case 3: ใบเสร็จคาเฟ่ After You

- Input: toast, kakigori, coffee, coupon discount
- Expected output: discount ไม่ถูกนับเป็นอาหาร และยอดหลังส่วนลดถูกต้อง
- Success criteria: item accuracy อย่างน้อย 90%

## Test Case 4: Street food เครื่องพิมพ์เล็ก

- Input: thermal receipt layout ไม่เป็นตาราง
- Expected output: อ่านชื่อรายการ จำนวน ราคา และ total
- Success criteria: อ่านรายการหลักครบและ currency เป็น THB

## Test Case 5: ใบเสร็จ + ส่วนลด

- Input: subtotal, promotion discount, final total
- Expected output: discount field มีค่าและ total ถูกต้อง
- Success criteria: total error ไม่เกิน 1 บาท และไม่มี discount เป็น item
