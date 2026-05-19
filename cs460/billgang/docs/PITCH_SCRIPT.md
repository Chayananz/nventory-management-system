# BillGang Pitch Script 10 นาที

## 0:00-1:00 Hook + Problem

พูดเปิดด้วยสถานการณ์จริง: "เคยไหมครับ กินข้าวกับเพื่อน 5 คน แต่สุดท้ายหารเท่ากันทั้งที่บางคนกินแค่น้ำกับของหวาน" อธิบาย pain point 3 อย่าง: ไม่แฟร์, คำนวณนาน 10-15 นาที, คนจ่ายก่อนต้องทวง

**Cue บนจอ:** เปิดหน้า Home และชี้ value proposition

## 1:00-2:00 Solution Concept

แนะนำ BillGang: AI อ่านใบเสร็จ เพื่อนเลือกเมนูที่ตัวเองกิน ระบบคำนวณ VAT/service/discount และสร้าง QR PromptPay

**Cue บนจอ:** แสดง 3 steps บนหน้า Home

## 2:00-4:00 Workflow Diagram

อธิบาย flow ทีละ step: Upload → AI 3 layers → Firestore → Members → Summary → QR

**Cue บนจอ:** เปิด `docs/SYSTEM_WORKFLOW_DIAGRAM.png`

## 4:00-7:00 Live Demo

1. สร้างห้องด้วยชื่อ host และ PromptPay  
2. Copy room code หรือแสดง invite QR  
3. ไปหน้า scan แล้วเลือก sample receipt  
4. ตรวจ ReceiptEditor และกดยืนยัน  
5. ไปหน้า select เลือกรายการที่ตัวเองกิน  
6. เปิด summary และ PromptPay QR  
7. Copy ข้อความสรุป / export image

**Cue บนจอ:** ใช้ห้อง demo หรือสร้างห้องใหม่

## 7:00-8:30 Technical: Fine-tuning 3 ชั้น

Layer 1 system prompt + few-shot examples 5 ใบเสร็จ  
Layer 2 Thai menu knowledge base เช่น กผก. = กระเพราหมูกรอบ  
Layer 3 structured output + Zod validation + retry logic

**Cue บนจอ:** เปิด `src/prompts/receiptPrompt.ts`, `thaiMenuKnowledge.ts`, `src/lib/claude.ts`

## 8:30-9:30 Metrics + Validation

เปิด Metrics Dashboard แสดง sessions, average duration,  average members, charts และ table ล่าสุด

**Cue บนจอ:** เปิด `/metrics` และ export CSV

## 9:30-10:00 Summary + Future Work

สรุปว่า BillGang แก้ปัญหา social/business challenge ด้วย AI workflow ที่ใช้งานได้จริง ลดเวลาคำนวณมากกว่า 90% และเพิ่มความแฟร์ Future work: OCR benchmark เพิ่ม, payment status tracking, LINE share integration
