"use client";

import { useMemo } from "react";
import { QRCodeSVG } from "qrcode.react";
import generatePayload from "promptpay-qr";
import { formatTHB } from "@/lib/utils";

export function PromptPayQR({ promptPayId, amount }: { promptPayId: string; amount: number }) {
  const payload = useMemo(() => generatePayload(promptPayId, { amount: Math.max(amount, 0) }), [promptPayId, amount]);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-lg border bg-white p-4">
        <QRCodeSVG value={payload} size={220} level="M" includeMargin />
      </div>
      <p className="text-center text-sm font-semibold">PromptPay {promptPayId}<br />ยอด {formatTHB(amount)}</p>
    </div>
  );
}
