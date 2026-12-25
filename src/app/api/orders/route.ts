import { NextRequest, NextResponse } from "next/server";
import type { OrderItemPayload, OrderRow } from "@/types/store";

type RuntimeStore = typeof globalThis & { __alobisimDemoOrders?: OrderRow[] };
const runtime = globalThis as RuntimeStore;
const getOrders = () => (runtime.__alobisimDemoOrders ??= []);

export async function GET() {
  return NextResponse.json({ orders: [...getOrders()].sort((a,b) => b.createdAt.getTime()-a.createdAt.getTime()).slice(0,20), mode: "memory-demo" });
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName || "").trim(); const phone = String(body.phone || "").trim();
    const email = body.email ? String(body.email).trim() : null; const city = String(body.city || "").trim();
    const address = String(body.address || "").trim(); const notes = body.notes ? String(body.notes).trim() : null;
    const items = Array.isArray(body.items) ? body.items as OrderItemPayload[] : [];
    if (!customerName || !phone || !city || !address || items.length === 0) return NextResponse.json({ error: "Missing required order fields" }, { status: 400 });
    const totalAmount = items.reduce((sum, item) => sum + Math.max(0, Number(item.unitPrice) || 0) * Math.max(1, Number(item.quantity) || 1), 0);
    const order: OrderRow = { id: Date.now(), orderCode: `ALO-${Math.floor(100000 + Math.random()*900000)}`, customerName, phone, email, city, address, notes, itemsJson: items, totalAmount, status: "demo_registered", createdAt: new Date() };
    getOrders().unshift(order);
    return NextResponse.json({ order, demo: true, message: "Demo order only; no payment or real fulfillment was initiated." }, { status: 201 });
  } catch { return NextResponse.json({ error: "Invalid order request" }, { status: 400 }); }
}
