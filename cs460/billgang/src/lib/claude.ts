import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { buildReceiptPrompt } from "@/prompts/receiptPrompt";
import { SAMPLE_RECEIPTS } from "@/lib/constants";

export const receiptSchema = z.object({
  restaurant_name: z.string().min(1),
  receipt_date: z.string().min(1),
  items: z.array(z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    original_text: z.string().min(1),
    qty: z.number().nonnegative(),
    unit_price: z.number().nonnegative(),
    total_price: z.number().nonnegative(),
  })).min(1),
  subtotal: z.number().nonnegative(),
  vat: z.number().nonnegative(),
  vat_rate: z.number().min(0).max(100),
  service_charge: z.number().nonnegative(),
  service_rate: z.number().min(0).max(100),
  discount: z.number().nonnegative(),
  total: z.number().nonnegative(),
  currency: z.string().min(1),
  confidence_score: z.number().min(0).max(1),
});

export type ReceiptSchema = z.infer<typeof receiptSchema>;

export async function analyzeReceiptWithClaude(imageBase64?: string, mimeType = "image/jpeg") {
  if (!process.env.ANTHROPIC_API_KEY || !imageBase64) return SAMPLE_RECEIPTS[0];

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await client.messages.create({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 2048,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: buildReceiptPrompt(attempt) },
              { type: "image", source: { type: "base64", media_type: mimeType as "image/jpeg" | "image/png" | "image/webp" | "image/gif", data: imageBase64 } },
              { type: "text", text: "Return only valid JSON matching the schema, no markdown or explanation." },
            ],
          },
        ],
      });

      const rawText = response.content[0].type === "text" ? response.content[0].text : "";
      console.log(JSON.stringify({ scope: "claude_raw_response", attempt, rawText }));
      const jsonText = rawText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
      const parsed = receiptSchema.parse(JSON.parse(jsonText));
      return parsed;
    } catch (error) {
      lastError = error;
      console.error(JSON.stringify({ scope: "claude_receipt_analysis", attempt, error: String(error) }));
    }
  }
  throw lastError;
}
