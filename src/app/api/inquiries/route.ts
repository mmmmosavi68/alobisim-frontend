import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try { const body = await req.json(); const name = String(body.name || "").trim(); const phone = String(body.phone || "").trim(); const message = String(body.message || "").trim();
    if (!name || !phone || !message) return NextResponse.json({ error: "Please complete all required fields" }, { status: 400 });
    return NextResponse.json({ accepted: true, demo: true, message: "Demo only: this inquiry was not stored or sent." }, { status: 202 });
  } catch { return NextResponse.json({ error: "Invalid inquiry request" }, { status: 400 }); }
}
