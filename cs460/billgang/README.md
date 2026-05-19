# BillGang

![BillGang Logo](public/logo.svg)

BillGang คือเว็บแอป AI สำหรับหารบิลค่าอาหารกับเพื่อนแบบแฟร์: host สแกนใบเสร็จ, Claude อ่านรายการอาหาร, เพื่อนเลือกเมนูที่ตัวเองกิน, ระบบคำนวณ VAT/service/discount และสร้าง QR PromptPay ให้โอนยอดตรงคน

## Tech Stack

Next.js 15 · TypeScript strict · Tailwind CSS · Claude · Firebase Auth/Firestore · React Hook Form · Zod · Recharts · qrcode.react · promptpay-qr · html2canvas

## Features

- สมัครสมาชิก/เข้าสู่ระบบด้วย Firebase Auth
- สร้างและเข้าร่วมห้องด้วย Party Code แบบกันรหัสซ้ำด้วย Firestore transaction
- Upload/Camera receipt และ sample receipts สำหรับทดสอบ
- Claude server-side API route พร้อม schema validation และ retry
- ReceiptEditor ให้แก้ผล AI ก่อนยืนยัน
- Real-time member list และ item selection
- สมาชิกเลือกเฉพาะเมนูที่ตัวเองกิน ระบบคิดยอดที่รับผิดชอบ
- Host รับผิดชอบยอดที่เหลือจากยอดรวมทั้งหมด
- PromptPay QR ตามยอดของแต่ละคน
- Copy summary และ export summary เป็น PNG
- Profile dashboard และ Metrics dashboard

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

ใส่ค่าใน `.env.local`:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
ANTHROPIC_API_KEY=...
```

Firebase ที่ต้องเปิด:

- Authentication → Sign-in method → Email/Password
- Firestore Database
- Deploy rules จาก `firebase-rules/firestore.rules`

ถ้ายังไม่ใส่ `ANTHROPIC_API_KEY` หรือไม่ได้อัปโหลดรูป ระบบจะ fallback เป็น sample receipt เพื่อใช้ demo ได้

## Verify

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Workflow Diagram

![Workflow](docs/SYSTEM_WORKFLOW_DIAGRAM.png)

## Project Structure

```text
billgang/
├── docs/
├── public/
├── src/app/
├── src/components/
├── src/hooks/
├── src/lib/
├── src/prompts/
├── src/services/
├── src/types/
├── tests/
└── firebase-rules/
```

## Credits

Project for CS460 Artificial Intelligence. Built with Next.js, Firebase, Claude, Tailwind CSS and open-source libraries.
