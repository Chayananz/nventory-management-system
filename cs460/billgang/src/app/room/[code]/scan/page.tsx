"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ReceiptEditor } from "@/components/ReceiptEditor";
import { ReceiptUploader } from "@/components/ReceiptUploader";
import { Progress } from "@/components/ui/progress";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { analyzeReceipt } from "@/services/receiptService";
import { attachReceipt, updateRoomStatus } from "@/services/roomService";
import { recordMetric } from "@/services/metricsService";
import type { ReceiptData } from "@/types/receipt";

export default function ScanPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = params.code.toUpperCase();
  const { user, loading: authLoading } = useRequireAuth();
  const [image, setImage] = useState<{ imageBase64?: string; mimeType?: string; previewUrl?: string; fileName?: string }>({});
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  async function runAnalyze() {
    setAnalyzing(true);
    setError("");
    const start = performance.now();
    await updateRoomStatus(code, "scanning");
    try {
      const result = await analyzeReceipt(image.imageBase64, image.mimeType);
      setReceipt(result);
      await recordMetric({ eventType: "ai_completed", roomCode: code, durationMs: Math.round(performance.now() - start), itemCount: result.items.length, aiConfidence: result.confidence_score });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "วิเคราะห์ใบเสร็จไม่สำเร็จ");
    } finally {
      setAnalyzing(false);
    }
  }

  if (authLoading || !user) return <AppShell><LoadingSpinner /></AppShell>;

  return (
    <AppShell>
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div>
          <h1 className="text-3xl font-black text-[#1A1A1A]">สแกนใบเสร็จ</h1>
          <p className="mt-1 text-sm text-[#888]">AI กำลังอ่านรายการอาหาร VAT Service และส่วนลด</p>
        </div>
        <ReceiptUploader
          onImage={(payload) => setImage({
            ...payload,
            previewUrl: payload.imageBase64 ? `data:${payload.mimeType};base64,${payload.imageBase64}` : undefined,
            fileName: payload.fileName,
          })}
          onSample={(sample) => { setReceipt(sample); setError(""); }}
          onAnalyze={runAnalyze}
          analyzing={analyzing}
          previewUrl={image.previewUrl}
          selectedFileName={image.fileName}
        />
        {error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-600">
            {error}
          </div>
        )}
        {analyzing && (
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 space-y-4">
            <Progress value={66} />
            <LoadingSpinner label="AI กำลังอ่านใบเสร็จ..." />
          </div>
        )}
        {receipt && (
          <ReceiptEditor
            receipt={receipt}
            onChange={setReceipt}
            onConfirm={async () => {
              await attachReceipt(code, receipt);
              await recordMetric({ eventType: "receipt_scanned", roomCode: code, itemCount: receipt.items.length, aiConfidence: receipt.confidence_score });
              router.push(`/room/${code}/select`);
            }}
          />
        )}
      </section>
    </AppShell>
  );
}
