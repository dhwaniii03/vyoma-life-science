"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ProductDropDown from "./common/ProductDropDown";
import { products } from "@/lib/productData";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isAlertBarVisible, setIsAlertBarVisible] = useState(true);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About us" },
    { href: "/product", label: "Product" },
    { href: "/how-to-use", label: "How to Use" },
    { href: "/green-carbonx", label: "Green CarbonX" },
    { href: "/blog", label: "Blog" },
    { href: "/contact-us", label: "Contact us" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-[100]">
      {/* Top Alert Bar */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isAlertBarVisible ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex justify-center items-center w-full bg-[#1F4E3D] text-white text-xs py-[13px] px-4 text-center shadow-sm font-medium relative">
          <span className="flex flex-wrap items-center justify-center gap-1">
            <span>
              📢 Reduce your input costs by up to 25–30% per acre with our
              Botanical Extracts crop solutions.
            </span>
            <p className="font-bold">Talk to our expert</p>
          </span>
          {/* Close Button */}
          <button
            onClick={() => setIsAlertBarVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
            aria-label="Close alert"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full mx-auto bg-white shadow-sm">
        <div className="flex max-w-[1512px] mx-auto items-center justify-between py-4 px-6 md:px-12 lg:px-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              className="h-10 w-auto"
              src="/Vyoma_logo.png"
              alt="Vyoma Life Science - Botanical Extracts and Crop Protection"
              width={100}
              height={26}
            />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden xl:flex items-center gap-10 text-[#0A0A0A] text-base font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const isProductLink = link.label === "Product";

              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() =>
                    isProductLink && setIsProductDropdownOpen(true)
                  }
                  onMouseLeave={() =>
                    isProductLink && setIsProductDropdownOpen(false)
                  }
                >
                  <Link href={link.href} className="pb-1 transition-colors">
                    {link.label}
                  </Link>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 top-5 border-b-2 border-b-[#1F4E3D] h-[24px] " />
                  )}
                  <span className="absolute bottom-0 left-0 right-0 top-5 cursor-pointer h-[24px] " />
                </li>
              );
            })}
          </ul>

          {/* Desktop Icon Actions */}
          <div className="hidden xl:flex items-center gap-5">
            {/* Search */}
            <button
              aria-label="Search"
              className="text-[#0A0A0A] hover:text-[#1F4E3D] transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-search"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                <path d="M21 21l-6 -6" />
              </svg>
            </button>

            {/* Mail */}
            <Link
              href="mailto:info@vyomalifescience.com"
              aria-label="Email us"
              className="text-[#0A0A0A] hover:text-[#1F4E3D] transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-mail"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
                <path d="M3 7l9 6l9 -6" />
              </svg>
            </Link>

            {/* Globe / World */}
            <button
              aria-label="Language / Region"
              className="text-[#0A0A0A] hover:text-[#1F4E3D] transition-colors duration-200"
            >
              <Image src="/earth.png" alt="Global Reach of Vyoma Life Science Solutions" width={24} height={24} />
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <button
            onClick={toggleMobileMenu}
            className="xl:hidden flex flex-col gap-1.5 w-6 h-6 justify-center items-center"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-[#0A0A0A] transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-[#0A0A0A] transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-[#0A0A0A] transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* Product Dropdown - Desktop Only */}
        <div
          className={`hidden xl:block absolute left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-100 transition-all duration-300 ease-in-out ${
            isProductDropdownOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-4 invisible hidden"
          }`}
          onMouseEnter={() => setIsProductDropdownOpen(true)}
          onMouseLeave={() => setIsProductDropdownOpen(false)}
        >
          <ProductDropDown products={products} />
        </div>

        {/* Mobile Menu */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col bg-white border-t border-gray-100">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <Link
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={`block px-6 py-4 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#1F4E3D] bg-[#1F4E3D]/5"
                        : "text-[#0A0A0A] hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {/* Mobile CTA Button */}
            <li className="p-6">
              <Link
                href="/contact-us"
                onClick={closeMobileMenu}
                className="block w-full bg-black font-semibold text-white text-sm text-center px-5 py-3 hover:bg-gray-800"
              >
                Get In Touch
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
