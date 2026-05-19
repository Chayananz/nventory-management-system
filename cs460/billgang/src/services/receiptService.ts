import type { ReceiptData } from "@/types/receipt";

export async function analyzeReceipt(imageBase64?: string, mimeType?: string): Promise<ReceiptData> {
  const response = await fetch("/api/analyze-receipt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageBase64, mimeType }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(typeof data.error === "string" ? data.error : "วิเคราะห์ใบเสร็จไม่สำเร็จ");
  }
  return response.json();
}
