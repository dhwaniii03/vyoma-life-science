import Link from "next/link";
import { Product } from "./ProductsGrid";
import Image from "next/image";

interface ProductDropDownProps {
  products: Product[];
}

const ProductDropDown = ({ products }: ProductDropDownProps) => {

  return (
    <div className="w-full bg-white transition-all duration-300">
      <div className="max-w-[1512px] mx-auto px-24 py-[50px]">
        {/* Products Horizontal Scroll Container */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
          <div className="flex gap-6 min-w-max pb-2">
            {products.map((product, index) => (
              <Link
                href={`/productDetail/${product.slug}`}
                key={index}
                className="max-h-[300px] flex flex-col cursor-pointer group w-[280px] flex-shrink-0"
              >
                {/* Image Container with Overlay Button */}
                <div className="relative overflow-hidden w-full h-[280px]">
                  <Image
                    src={product.image}
                    alt={product.name.toLowerCase()}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Info */}
                <div className="flex flex-col mt-[10px]">
                  <h3 className="text-2xl font-medium leading-[30px] text-[#0A0A0A]">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#0A0A0A]/60 leading-[150%]">
                    {product.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDropDown;
