import ShopClient from "@/components/shop/ShopClient";
import { PRODUCTS } from "@/data/store";

export default function ShopPage() {
  return <ShopClient initialProducts={PRODUCTS} />;
}
