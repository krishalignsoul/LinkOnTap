import ProductMaterialSelection from "@/components/LandingPanel/ProductSections/MaterialSelection";
import { materialSelection } from "@/content/LandingPanel/DigitalCards/materialSelection";

export default function MaterialSelection() {
  return <ProductMaterialSelection content={materialSelection} />;
}
