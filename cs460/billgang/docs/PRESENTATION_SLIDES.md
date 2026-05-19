# BillGang Presentation Slides

## Slide 1: BillGang
- AI ช่วยหารบิลค่าอาหารกับเพื่อน
- CS460 Artificial Intelligence
- Visual: logo + receipt + PromptPay QR

## Slide 2: Problem
- หารเท่ากันไม่แฟร์
- คำนวณเอง 10-15 นาที
- ลืม VAT/service/discount ง่าย
- Visual: กลุ่มเพื่อนกับใบเสร็จยาว

## Slide 3: Target Users
- นักศึกษา
- คนทำงาน
- คนจ่ายก่อนในกลุ่ม
- Visual: user personas

## Slide 4: Solution
- Scan receipt
- Select items
- Fair split
- PromptPay QR
- Visual: 3-step workflow

## Slide 5: Workflow Diagram
- Upload → AI 3 layers → Firestore → Members → Summary → QR
- Visual: `SYSTEM_WORKFLOW_DIAGRAM.png`

## Slide 6: AI Customization
- System prompt + few-shot
- Thai menu knowledge base
- Structured output + Zod + retry
- Visual: 3-layer AI stack

## Slide 7: Technical Architecture
- Next.js 15
- Claude
- Firebase Auth/Firestore
- Recharts metrics
- Visual: architecture blocks

## Slide 8: Live Demo
- Create room
- Scan sample receipt
- Edit AI result
- Members select items
- Visual: screen recording

## Slide 9: Calculation Logic
- Food share per item
- VAT/service by proportion
- Discount by proportion
- Visual: formula diagram

## Slide 10: Validation
- Total sessions
- Average duration
- Average items
- Event distribution
- Visual: metrics dashboard

## Slide 11: Business & Social Impact
- Fairness
- Time saving
- Reduced awkward payment follow-up
- Visual: before/after table

## Slide 12: Future Work
- LINE share integration
- Payment status tracking
- More receipt datasets
- OCR confidence per item
