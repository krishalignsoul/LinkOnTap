import ProductMaterialSelection from "@/components/ProductSections/MaterialSelection";
import { materialSelection } from "@/content/LandingPanel/NfcCard/materialSelection";

export default function MaterialSelection() {
  return <ProductMaterialSelection content={materialSelection} />;
}
