"use client";

import { useEffect, useState } from "react";
import { Heart, LogOut, Package, UserCheck } from "lucide-react";
import type { OrderRow } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { useLang } from "@/i18n/LanguageContext";
import SplitWords from "@/components/ui/SplitWords";
import GlassCard from "@/components/ui/GlassCard";
import ProductCard from "@/components/ui/ProductCard";
import MagneticButton from "@/components/ui/MagneticButton";

export default function AccountPage() {
  const { user, signInDemo, signOutDemo, wishlist } = useStore();
  const { t, fmtPrice } = useLang();

  const [tab, setTab] = useState<"orders" | "wishlist" | "profile">("orders");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [nameInput, setNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(() => setOrders([]));
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !phoneInput.trim()) return;
    signInDemo(nameInput, phoneInput);
  };

  return (
    <div className="pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6">
        <span className="glass font-mono inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--accent-2)]">
          <UserCheck className="size-3.5" />
          {t.account.demoBadge}
        </span>

        <h1 className="display mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-black text-[var(--fg)]">
          <SplitWords text={t.account.title} />
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
          {t.account.sub}
        </p>

        {/* Auth Card or Active Profile */}
        {!user ? (
          <GlassCard tilt={0} className="mt-8 max-w-lg p-6 sm:p-8">
            <h2 className="text-lg font-black text-[var(--fg)]">
              {t.account.signInTitle}
            </h2>
            <form onSubmit={handleSignIn} className="mt-5 space-y-4">
              <input
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t.account.namePlaceholder}
                className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
              />
              <input
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder={t.account.phonePlaceholder}
                className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
              />
              <MagneticButton type="submit" size="md">
                {t.account.signInBtn}
              </MagneticButton>
            </form>
          </GlassCard>
        ) : (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div>
              <div className="text-base font-black text-[var(--fg)]">
                {user.name}
              </div>
              <div className="font-mono text-xs text-[var(--muted)]">
                {user.phone}
              </div>
            </div>
            <button
              type="button"
              onClick={signOutDemo}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-rose-400 hover:border-rose-400"
            >
              <LogOut className="size-3.5" />
              {t.account.signOutBtn}
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
              tab === "orders"
                ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                : "glass text-[var(--fg)]"
            }`}
          >
            <Package className="size-4" />
            {t.account.tabOrders} ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("wishlist")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
              tab === "wishlist"
                ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                : "glass text-[var(--fg)]"
            }`}
          >
            <Heart className="size-4" />
            {t.account.tabWishlist} ({wishlist.length})
          </button>
        </div>

        {/* Tab Views */}
        <div className="mt-8">
          {tab === "orders" && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <GlassCard tilt={0} className="p-8 text-center text-sm text-[var(--muted)]">
                  {t.account.noOrders}
                </GlassCard>
              ) : (
                orders.map((o) => (
                  <GlassCard key={o.id} tilt={0} className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                      <div>
                        <span className="font-mono text-sm font-black text-[var(--accent)]">
                          {o.orderCode}
                        </span>
                        <span className="mx-3 text-xs text-[var(--muted)]">
                          {o.customerName} · {o.city}
                        </span>
                      </div>
                      <span className="rounded-full bg-[var(--accent-2)]/15 px-3 py-1 text-xs font-bold text-[var(--accent-2)]">
                        {t.account.statusRegistered}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="text-[var(--muted)]">
                        {(o.itemsJson || [])
                          .map((it) => `${it.name} (×${it.quantity})`)
                          .join(" ، ")}
                      </div>
                      <div className="text-sm font-black text-[var(--fg)]">
                        {fmtPrice(o.totalAmount)}
                      </div>
                    </div>
                  </GlassCard>
                ))
              )}
            </div>
          )}

          {tab === "wishlist" && (
            <>
              {wishlist.length === 0 ? (
                <GlassCard tilt={0} className="p-8 text-center text-sm text-[var(--muted)]">
                  {t.account.noWishlist}
                </GlassCard>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlist.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
