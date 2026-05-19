import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();
  console.info(JSON.stringify({ scope: "metrics_api", payload }));
  return NextResponse.json({ ok: true });
}
