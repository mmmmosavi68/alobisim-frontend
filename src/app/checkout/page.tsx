"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useLang } from "@/i18n/LanguageContext";
import SplitWords from "@/components/ui/SplitWords";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, user } = useStore();
  const { t, pick, fmt, fmtPrice } = useLang();

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setError("");
    setSubmitting(true);

    try {
      const items = cart.map((c) => ({
        productId: c.productId,
        slug: c.slug,
        name: pick(c.nameFa, c.nameEn, c.nameAr),
        variantId: c.variantId,
        variantLabel: pick(c.variantLabelFa, c.variantLabelEn, c.variantLabelAr),
        unitPrice: c.unitPrice,
        quantity: c.quantity,
        image: c.image,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          city,
          address,
          notes,
          items,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order error");
      setOrderCode(data.order.orderCode);
      clearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to register order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6">
        <span className="glass font-mono inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--accent)]">
          <ShieldCheck className="size-3.5" />
          {t.checkout.eyebrow}
        </span>

        <h1 className="display mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-black text-[var(--fg)]">
          <SplitWords text={t.checkout.title} />
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
          {t.checkout.sub}
        </p>

        {/* Honest Demo Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-4 text-xs font-semibold text-[var(--fg)]">
          <Info className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
          <span>{t.checkout.demoBanner}</span>
        </div>

        {orderCode ? (
          <GlassCard tilt={0} className="mt-10 p-8 text-center sm:p-12">
            <CheckCircle2 className="mx-auto size-14 text-[var(--accent-2)]" />
            <h2 className="mt-5 text-2xl font-black text-[var(--fg)]">
              {t.checkout.successTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {t.checkout.successSub}
            </p>
            <div className="font-mono mx-auto mt-5 inline-block rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface-2)] px-6 py-3 text-xl font-black text-[var(--accent)]">
              {orderCode}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/account" size="md">
                {t.checkout.viewAccount}
              </MagneticButton>
              <MagneticButton href="/" size="md" variant="ghost" arrow={false}>
                {t.checkout.backHome}
              </MagneticButton>
            </div>
          </GlassCard>
        ) : cart.length === 0 ? (
          <GlassCard tilt={0} className="mt-10 p-10 text-center">
            <h2 className="text-lg font-bold text-[var(--fg)]">{t.cart.empty}</h2>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-bold text-[var(--accent-fg)]"
            >
              {t.cart.browseShop}
            </Link>
          </GlassCard>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <form onSubmit={handleSubmit} className="lg:col-span-7">
              <GlassCard tilt={0} className="space-y-4 p-6 sm:p-8">
                <h2 className="text-lg font-black text-[var(--fg)]">
                  {t.checkout.customerInfo}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.checkout.name}
                    className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.checkout.phone}
                    className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.checkout.email}
                    className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t.checkout.city}
                    className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.checkout.address}
                  className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.checkout.notes}
                  className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                />
                {error && <p className="text-xs font-bold text-rose-400">{error}</p>}
                <MagneticButton type="submit" disabled={submitting} size="lg">
                  {submitting ? t.checkout.submitting : t.checkout.submit}
                </MagneticButton>
              </GlassCard>
            </form>

            <div className="lg:col-span-5">
              <GlassCard tilt={0} className="p-6 sm:p-8">
                <h2 className="text-lg font-black text-[var(--fg)]">
                  {t.checkout.orderSummary}
                </h2>
                <div className="mt-5 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-[var(--fg)]">
                          {pick(item.nameFa, item.nameEn, item.nameAr)}
                        </div>
                        <div className="text-[var(--muted)]">
                          {fmt(item.quantity)} ×{" "}
                          {pick(
                            item.variantLabelFa,
                            item.variantLabelEn,
                            item.variantLabelAr
                          )}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-[var(--fg)] shrink-0">
                        {fmtPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between text-base font-black text-[var(--fg)]">
                  <span>{t.cart.subtotal}</span>
                  <span>{fmtPrice(cartSubtotal)}</span>
                </div>
              </GlassCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
