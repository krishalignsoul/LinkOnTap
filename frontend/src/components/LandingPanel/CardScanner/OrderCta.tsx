import ProductOrderCta from "@/components/LandingPanel/ProductSections/OrderCta";
import { orderCta } from "@/content/LandingPanel/CardScanner/orderCta";

export default function OrderCta() {
  return <ProductOrderCta content={orderCta} />;
}
