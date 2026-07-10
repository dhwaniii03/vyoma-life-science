import ProductsGrid from "../common/ProductsGrid";
import { products } from "@/lib/productData";

const ProductsDisplay = () => {
  return (
    <div className="flex flex-col items-center pb-[110px]">
      <ProductsGrid
        sectionLabel="Our Solutions"
        title="Next-Gen Bio Inputs for Modern Agriculture"
        subtitle="Innovative biostimulants, plant nutrition, and crop protection solutions."
        description=" We offer a comprehensive range of bio-based solutions to protect crops from pests, diseases, and nutrient deficiencies. Our portfolio includes immunity boosters, growth promoters, flower enhancers, root development solutions, and soil fertility enhancers—designed to improve productivity while supporting sustainable agriculture."
        products={products}
        paddingClasses="md:pt-[310px] pb-10 md:pb-16"
        variant="steps"
        isbgImageVisible={true}
        ctaButtonLabel="View Product"
      />
      
      <div 
        data-aos="fade-up" 
        className="text-[#0A0A0A] text-2xl md:text-3xl lg:text-4xl font-semibold mt-6 md:mt-10 px-6 text-center"
      >
        And More Products to Come...
      </div>
    </div>
  );
};

export default ProductsDisplay;
