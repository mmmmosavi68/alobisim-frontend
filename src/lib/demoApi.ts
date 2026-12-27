import type { OrderItemPayload, OrderRow } from "@/types/store";

const ORDERS_KEY = "alobisim-demo-orders";

function readStoredOrders(): OrderRow[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Omit<OrderRow, "createdAt"> & { createdAt: string }>;
    return parsed.map((o) => ({
      ...o,
      createdAt: new Date(o.createdAt),
    }));
  } catch {
    return [];
  }
}

export async function getDemoOrders(): Promise<OrderRow[]> {
  return readStoredOrders()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 20);
}

export async function submitDemoOrder(payload: {
  customerName: string;
  phone: string;
  email?: string | null;
  city: string;
  address: string;
  notes?: string | null;
  items: OrderItemPayload[];
}): Promise<{ order: OrderRow; demo: true; message: string }> {
  const customerName = String(payload.customerName || "").trim();
  const phone = String(payload.phone || "").trim();
  const email = payload.email ? String(payload.email).trim() : null;
  const city = String(payload.city || "").trim();
  const address = String(payload.address || "").trim();
  const notes = payload.notes ? String(payload.notes).trim() : null;
  const items = Array.isArray(payload.items) ? payload.items : [];

  if (!customerName || !phone || !city || !address || items.length === 0) {
    throw new Error("Missing required order fields");
  }

  const totalAmount = items.reduce(
    (sum, item) =>
      sum +
      Math.max(0, Number(item.unitPrice) || 0) *
        Math.max(1, Number(item.quantity) || 1),
    0
  );

  const order: OrderRow = {
    id: Date.now(),
    orderCode: `ALO-${Math.floor(100000 + Math.random() * 900000)}`,
    customerName,
    phone,
    email,
    city,
    address,
    notes,
    itemsJson: items,
    totalAmount,
    status: "demo_registered",
    createdAt: new Date(),
  };

  const existing = readStoredOrders();
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...existing].slice(0, 20)));
  } catch {
    // ignore storage quota errors
  }

  return {
    order,
    demo: true,
    message: "Demo order only; no payment or real fulfillment was initiated.",
  };
}

export async function submitDemoInquiry(payload: {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}): Promise<{ accepted: true; demo: true; message: string }> {
  const name = String(payload.name || "").trim();
  const phone = String(payload.phone || "").trim();
  const message = String(payload.message || "").trim();

  if (!name || !phone || !message) {
    throw new Error("Please complete all required fields");
  }

  return {
    accepted: true,
    demo: true,
    message: "Demo only: this inquiry was not stored or sent.",
  };
}
