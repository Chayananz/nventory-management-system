import { describe, expect, it } from "vitest";
import { receiptSchema } from "@/lib/claude";
import { SAMPLE_RECEIPTS } from "@/lib/constants";

describe("receipt schema and sample accuracy", () => {
  it("validates all deterministic sample receipts", () => {
    for (const receipt of SAMPLE_RECEIPTS) {
      const parsed = receiptSchema.parse(receipt);
      expect(parsed.items.length).toBeGreaterThan(0);
      expect(parsed.currency).toBe("THB");
      expect(parsed.confidence_score).toBeGreaterThanOrEqual(0.85);
    }
  });
});
