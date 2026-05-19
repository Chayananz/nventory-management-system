import { NextResponse } from "next/server";
import { z } from "zod";
import { analyzeReceiptWithClaude } from "@/lib/claude";

const requestSchema = z.object({
  imageBase64: z.string().optional(),
  mimeType: z.string().optional(),
});

const buckets = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const bucket = buckets.get(ip) ?? { count: 0, resetAt: now + 60_000 };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + 60_000;
  }
  bucket.count += 1;
  buckets.set(ip, bucket);
  if (bucket.count > 10) return NextResponse.json({ error: "เกิน rate limit 10 requests/min" }, { status: 429 });

  try {
    const body = requestSchema.parse(await request.json());
    const result = await analyzeReceiptWithClaude(body.imageBase64, body.mimeType);
    return NextResponse.json(result);
  } catch (error) {
    const message = String(error);
    console.error(JSON.stringify({ scope: "api_analyze_receipt", error: message }));
    if (message.includes("429") || message.toLowerCase().includes("quota")) {
      return NextResponse.json(
        { error: "Claude quota เต็มหรือยังไม่ได้เปิด billing/quota สำหรับ key นี้ ลองรอสักครู่หรือใช้ sample receipt เพื่อ demo ก่อน" },
        { status: 429 },
      );
    }
    return NextResponse.json({ error: "AI วิเคราะห์ใบเสร็จไม่สำเร็จ กรุณาลองรูปที่ชัดขึ้นหรือใช้ sample receipt" }, { status: 400 });
  }
}
