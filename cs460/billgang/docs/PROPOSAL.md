# BillGang Project Proposal

## 1. หัวข้อโครงการและทีม

**ชื่อโครงการ:** BillGang: AI-Powered Fair Receipt Splitting  
**รายวิชา:** CS460 Artificial Intelligence  
**Track:** Business & Lifestyle Track อิงแนวคิด Smart Receipt & Tax Organizer  
**ทีม:** นักศึกษา CS460

## 2. Problem Statement

เมื่อไปกินข้าวกับเพื่อนเป็นกลุ่ม การหารเท่ากันมักไม่แฟร์ เพราะแต่ละคนสั่งอาหารและเครื่องดื่มไม่เท่ากัน การคำนวณเองทีละรายการใช้เวลาประมาณ 10-15 นาที เสี่ยงลืม VAT, service charge หรือส่วนลด และคนจ่ายก่อนต้องตามทวงเงินทีละคนซึ่งสร้างความอึดอัด

## 3. Target Users

- นักศึกษาและคนทำงานที่กินข้าวกับเพื่อนเป็นกลุ่ม
- คนที่เป็น host หรือคนจ่ายเงินก่อน
- กลุ่มที่ต้องการแบ่งบิลตามรายการจริง ไม่ใช่หารเท่า
- ร้านอาหารที่มีใบเสร็จไทย ทั้งร้าน chain, คาเฟ่, street food และร้านอาหารตามสั่ง

## 4. Solution Concept

BillGang เป็นเว็บแอปที่ให้ host สร้างห้อง ถ่ายใบเสร็จ แล้วให้ AI อ่านรายการอาหารจากภาพ เพื่อนแต่ละคนเข้าห้องผ่าน QR และเลือกเมนูที่ตัวเองสั่ง ระบบคำนวณยอดรายคนโดยกระจาย VAT, service charge และส่วนลดตามสัดส่วนอาหารจริง จากนั้นสร้าง QR PromptPay ยอดตรงคนให้โอนทันที

**Value Proposition**

- ลดเวลาคำนวณจาก 10-15 นาทีเหลือน้อยกว่า 1 นาที
- เพิ่มความแฟร์ด้วยการจ่ายตามรายการที่กินจริง
- ลด error จากการคำนวณมือ
- ลด friction ในการทวงเงินด้วยข้อความสรุปและ QR PromptPay

## 5. Workflow Diagram

ดูไฟล์ `docs/SYSTEM_WORKFLOW_DIAGRAM.png`

Flow หลัก: User → Upload → AI Layer 1 System Prompt/Few-shot → AI Layer 2 Thai Menu Knowledge Base → AI Layer 3 Output Schema/Zod/Retry → Firestore → Members Select → Summary → PromptPay QR

## 6. Tech Stack และเหตุผล

- Next.js 15 + TypeScript strict: เหมาะกับ production web app, API route, App Router และ type safety
- Tailwind CSS + shadcn/ui: สร้าง UI responsive ได้เร็วและสม่ำเสมอ
- Claude: รองรับ vision และอ่านใบเสร็จได้รวดเร็ว
- Firebase Firestore: real-time listener สำหรับสมาชิกหลายคน
- Firebase Auth Email/Password: ให้ผู้ใช้สมัคร/เข้าสู่ระบบก่อนสร้างหรือเข้าร่วมห้อง
- React Hook Form + Zod: validation ฝั่ง client และ server
- qrcode.react + promptpay-qr: สร้าง QR invite และ QR PromptPay
- Recharts: dashboard สำหรับ metrics validation
- html2canvas: export summary เป็นรูปภาพ
- Vercel: deploy Next.js ได้ตรง stack

## 7. แผนหา Data

1. Self-collected receipts 50 ใบ: เก็บใบเสร็จจากร้านอาหารไทย ร้านอาหารตามสั่ง คาเฟ่ และ chain restaurant โดย anonymize ข้อมูลส่วนบุคคล
2. Synthetic data จาก Claude: สร้างตัวอย่างใบเสร็จหลายรูปแบบ เช่น มี VAT, service, discount, abbreviations และ thermal printer noise
3. Reference จาก SROIE dataset: ใช้เป็นแนวทาง layout extraction ของ receipt fields และ evaluation methodology

## 8. แผน Fine-tune / Customization 3 ชั้น

**Layer 1: System Prompt + Few-shot Learning**  
ไฟล์ `src/prompts/receiptPrompt.ts` กำหนด role, extraction rules และ inject ตัวอย่าง 5 แบบ

**Layer 2: Thai Menu Knowledge Base**  
ไฟล์ `src/prompts/thaiMenuKnowledge.ts` รวมคำย่อเมนูไทย, chain hints, VAT/service/discount patterns

**Layer 3: Output Schema Enforcement**  
API route ใช้ Claude structured output, Zod validation และ retry สูงสุด 2 ครั้งเมื่อผลลัพธ์ไม่ตรง schema

## 9. แผนการวัดผล

- AI item accuracy: เปรียบเทียบรายการที่ AI อ่านกับ ground truth
- Total amount error: ตรวจว่ายอดรวมหลัง VAT/service/discount คลาดเคลื่อนไม่เกิน 1 บาท
- Scan-to-summary duration: วัดเวลาจากกดวิเคราะห์ถึง summary
- Session metrics: จำนวนห้อง จำนวนสมาชิกเฉลี่ย และ completion rate

## 10. Timeline 6 สัปดาห์

| สัปดาห์ | งาน |
|---|---|
| 1 | เก็บ requirement, ออกแบบ workflow, ทำ proposal |
| 2 | สร้าง Next.js app, Firebase schema, UI หลัก |
| 3 | Claude prompt, knowledge base, schema validation |
| 4 | Real-time room, item selection, calculation service |
| 5 | Metrics dashboard, export image, security rules |
| 6 | Testing, polish UI, pitch video, deploy Vercel |

## 11. ผลที่คาดหวัง

BillGang จะช่วยลดเวลาหารบิลได้มากกว่า 90%, ลดความผิดพลาดในการคำนวณ และทำให้การกินข้าวกับเพื่อนแฟร์และสบายใจขึ้น พร้อมมี validation dashboard เพื่อพิสูจน์ผลลัพธ์เชิงระบบ
