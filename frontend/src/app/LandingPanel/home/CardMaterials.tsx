import ProductMaterialSelection from "@/components/ProductSections/MaterialSelection";
import { cardMaterials } from "@/content/LandingPanel/Home/cardMaterials";

export default function CardMaterials() {
  return <ProductMaterialSelection content={cardMaterials} />;
}
