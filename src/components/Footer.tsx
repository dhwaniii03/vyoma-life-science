"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { products } from "@/lib/productData";

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/productDetail/")) {
    return null;
  }

  return (
    <footer className="w-full bg-black text-white pt-8 px-6 md:px-12 lg:px-24 lg:pt-12">
      <div className="container relative overflow-hidden mx-auto ">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[213px] mb-[60px]">
          {/* Left Column */}
          <div className="max-w-full lg:max-w-[312px]">
            <div className="flex items-center gap-3 mb-4">
              <Link href="/">
                <div className="relative w-[185px] h-12">
                  <Image
                    src="/logo-footer.png"
                    alt="Vyoma Life Science Logo - Sustainable Farming Solutions"
                    fill
                    sizes="185px"
                    className="object-contain"
                  />
                </div>
              </Link>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
             Advanced crop protection solutions for safer, sustainable, and residue-free farming.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-[14px] text-xl">
              <div className="rounded-full border-[1px] border-white/10 p-[15px]">
                <Link
                  href="https://www.facebook.com/"
                  className="hover:text-green-500"
                >
                  <FaFacebookF />
                </Link>
              </div>
              <div className="rounded-full border-[1px] border-white/10 p-[15px]">
                <Link
                  href="https://www.instagram.com/?hl=en"
                  className="hover:text-green-500"
                >
                  <FaInstagram />
                </Link>
              </div>
              <div className="rounded-full border-[1px] border-white/10 p-[15px]">
                <Link
                  href="https://www.youtube.com/"
                  className="hover:text-green-500"
                >
                  <FaYoutube />
                </Link>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-10 justify-between">
            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-5">QUICK LINKS</h3>
              <ul className="font-normal text-white/80 text-sm space-y-2">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product"
                    className="hover:text-white transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-to-use"
                    className="hover:text-white transition-colors"
                  >
                    How to Use
                  </Link>
                </li>
                <li>
                  <Link
                    href="/green-carbonx"
                    className="hover:text-white transition-colors"
                  >
                    Green CarbonX
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Products */}
            <div>
              <h3 className="font-semibold mb-5">OUR PRODUCTS</h3>
              <ul className="font-normal text-white/80 text-sm flex flex-col gap-2">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/productDetail/${product.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {product.name} – {product.subtitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-5">SUPPORT</h3>
              <ul className="font-normal text-white/80 text-sm space-y-2">
                <li>
                  <Link
                    href="/faq"
                    className="hover:text-white transition-colors"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-white transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="w-full max-h-[199px] opacity-10 absolute bottom-0 pointer-events-none h-[199px]">
          <Image
            src="/logo-footer.png"
            alt="Vyoma Life Science Background Logo"
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <div className="text-center text-white text-sm border-t border-gray-700 pt-5 pb-6 relative z-10">
          © {new Date().getFullYear()} Vyoma Bio Solutions Private Limited — All
          Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
