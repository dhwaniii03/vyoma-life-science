import ProductsGrid from "../common/ProductsGrid";
import { products } from "../../lib/productData";

const ProductsSection = () => {
  return (
    <ProductsGrid
      sectionLabel="Our Products"
      title="Botanical Extracts Crop Protection Range"
      description="A comprehensive range of scientifically developed Botanical Extracts formulations designed to boost plant immunity, support growth, and protect crops from diseases and pests safely and sustainably."
      products={products}
      variant="default"
      isbgImageVisible={true}
    />
  );
};

export default ProductsSection;
