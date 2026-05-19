"use client";

import { QRCodeSVG } from "qrcode.react";

export function InviteQR({ url }: { url: string }) {
  return (
    <div className="rounded-lg border bg-white p-3">
      <QRCodeSVG value={url} size={184} level="M" includeMargin />
    </div>
  );
}
