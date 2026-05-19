"use client";

import { Camera, ImagePlus, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SAMPLE_RECEIPTS } from "@/lib/constants";
import { fileToBase64 } from "@/lib/utils";
import type { ReceiptData } from "@/types/receipt";

export function ReceiptUploader({
  onImage,
  onSample,
  onAnalyze,
  analyzing,
  previewUrl,
  selectedFileName,
}: {
  onImage: (payload: { imageBase64: string; mimeType: string; fileName: string }) => void;
  onSample: (receipt: ReceiptData) => void;
  onAnalyze: () => void;
  analyzing: boolean;
  previewUrl?: string;
  selectedFileName?: string;
}) {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-5">
          <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#E5E5E0] bg-[#F5F5F0] p-6 text-center transition-colors hover:border-[#BBBBBB] hover:bg-[#EFEFEB]">
            <Camera className="h-9 w-9 text-[#888]" />
            <span className="font-bold">ถ่ายรูปหรืออัปโหลดใบเสร็จ</span>
            <span className="text-sm text-muted-foreground">รองรับ JPG, PNG, WebP และเปิดกล้องหลังบนมือถือ</span>
            <input
              className="sr-only"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) onImage({ imageBase64: await fileToBase64(file), mimeType: file.type, fileName: file.name });
              }}
            />
          </label>
          {previewUrl && (
            <div className="mt-4 grid gap-3 rounded-lg border bg-white p-3 sm:grid-cols-[160px_1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="ตัวอย่างใบเสร็จที่เลือก" className="h-48 w-full rounded-md object-cover sm:h-40" />
              <div className="space-y-1">
                <p className="font-bold text-[#1A1A1A]">เลือกไฟล์แล้ว</p>
                <p className="break-all text-sm text-muted-foreground">{selectedFileName}</p>
                <p className="text-sm text-muted-foreground">กด “วิเคราะห์ด้วย AI” เพื่อส่งรูปนี้ไปให้ Claude อ่านใบเสร็จ</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      <div className="grid gap-3 sm:grid-cols-3">
        {SAMPLE_RECEIPTS.map((receipt, index) => (
          <Button key={receipt.restaurant_name} variant="outline" onClick={() => onSample(receipt)} className="h-auto justify-start py-3">
            <ImagePlus className="h-4 w-4" /> ตัวอย่าง {index + 1}: {receipt.restaurant_name}
          </Button>
        ))}
      </div>
      <Button size="lg" onClick={onAnalyze} disabled={analyzing} className="w-full">
        <Wand2 className="h-5 w-5" /> วิเคราะห์ด้วย AI
      </Button>
    </div>
  );
}
