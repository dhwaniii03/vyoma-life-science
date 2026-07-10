import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductInfo from "@/components/productDetail/ProductInfo";
import { getProductBySlug } from "@/lib/productData";
import EasyUnderstanding from "@/components/productDetail/EasyUnderstanding";
import WorksBetter from "@/components/productDetail/WorksBetter";
import KeyEffects from "@/components/productDetail/KeyEffects";
// import QuoteSection from "@/components/productDetail/QuoteSection";
// import ContactSection from "@/components/home/ContactSection";
// import Effectively from "@/components/productDetail/Effectively";
// import RealResult from "@/components/productDetail/RealResult";
import AOSProvider from "@/components/common/AOSProvider";
// import VideoPlayer from "@/components/productDetail/VideoPlayer";
// import { getVideosByProductSlug } from "@/lib/videoData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = `${product.name} — ${product.subtitle.trim()}`;
  const description = product.description.slice(0, 155) + "…";

  return {
    title: product.name,
    description,
    openGraph: {
      title,
      description,
      url: `https://vyoma-bio-solutions-private-limited.vercel.app/productDetail/${product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}


export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // const videos = getVideosByProductSlug(slug);

  return (
    <AOSProvider>
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: product.name,
              description: product.description,
              image: `https://vyoma-bio-solutions-private-limited.vercel.app${product.image}`,
              brand: {
                "@type": "Brand",
                name: "Vyoma Bio Solutions",
              },
            }),
          }}
        />
        <ProductInfo product={product} />
        {/* <VideoPlayer videos={videos} productName={product.name} /> */}
        {product.keyEffects && product.keyEffects.length > 0 && (
          <KeyEffects
            keyEffects={product.keyEffects}
          />
        )}
        {/* <EasyUnderstanding /> */}

        {/* <WorksBetter /> */}
        {/* <Effectively product={product} /> */}
        {/* <RealResult /> */}
        {/* <QuoteSection /> */}
        {/* <ContactSection /> */}
      </div>
    </AOSProvider>
  );
}
