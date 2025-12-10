import React from "react";
import Navigation from "../Navigation/Navigation";
import { Link } from "react-router-dom";
import Footer from "../../Footer/Footer";
import { useLoaderData } from "react-router-dom";
import Product from "../Product/Product"; // Assuming this component is updated for the new style

const Root = () => {
  // Sample featured products data
  const featuredProducts = useLoaderData();

  return (
    // Base container uses elegant serif font for a luxury feel
    <div className="min-h-screen flex flex-col font-serif text-gray-900 bg-white">
      <Navigation />

      {/* Hero Section - Elevated Banner with Contrast */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-24 sm:px-6 lg:px-8 text-center">
          {/* Headline: More dramatic, high-contrast, black-on-white */}
          <h1 className="text-5xl md:text-7xl font-light tracking-wider mb-6 text-black uppercase">
            The{" "}
            <span className="font-semibold border-b-2 border-black pb-1">
              New
            </span>{" "}
            Collection
          </h1>

          {/* Subtitle: Smaller, cleaner text */}
          <p className="text-base md:text-lg text-gray-700 max-w-xl mx-auto mb-12 font-sans italic">
            A refined selection of timeless essentials. Available now for a
            limited time.
          </p>

          <div className="flex justify-center gap-6">
            {/* Primary Button: Black/White Contrast */}
            <Link
              to="/products"
              className="px-10 py-3 text-sm tracking-widest uppercase border-2 border-black bg-black text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              Shop All
            </Link>
            {/* Secondary Button: Outline/Invisible */}
            <Link
              to="/about"
              className="px-10 py-3 text-sm tracking-widest uppercase text-black font-semibold border-2 border-transparent hover:border-black transition-colors duration-300"
            >
              Discover The Story
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Products Section - Magazine Grid Look */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header: Minimalist and centered */}
          <div className="text-center mb-16">
            <h2 className="text-2xl font-normal text-black uppercase tracking-widest border-b border-gray-300 inline-block pb-2">
              Featured Items
            </h2>
          </div>

          {/* Product Grid: Now a tighter 3-column grid with increased gap */}
          {/* Note: The 'Product' component styling will also need updates (no shadow, clean text) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProducts.slice(0, 3).map((pdt, index) => (
              <div
                key={pdt.id || index}
                // Removed animation to keep UI simple and fast-loading
              >
                {/* Assuming 'Product' component has been stripped of unnecessary borders/shadows */}
                <Product pdt={pdt} />
              </div>
            ))}
          </div>

          {/* See More: Simple text link instead of a large button */}
          <div className="mt-16 text-center">
            <Link
              to="/products"
              className="text-base text-black underline font-sans hover:text-gray-700 transition-colors duration-200"
            >
              View More Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section (Main Content) - Simple Text Pillars */}
      <main className="flex-grow border-t border-gray-200">
        <section className="max-w-6xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Feature 1 */}
            <div className="p-4 md:p-0">
              <h3 className="text-xl font-bold mb-2 uppercase tracking-widest">
                Timeless Design
              </h3>
              <p className="text-gray-600 leading-relaxed font-sans text-sm">
                Optimized rendering ensures your application runs smoothly on
                any device without lag.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-4 md:pl-12">
              <h3 className="text-xl font-bold mb-2 uppercase tracking-widest">
                Ethically Sourced
              </h3>
              <p className="text-gray-600 leading-relaxed font-sans text-sm">
                Built with the latest security best practices including strict
                data validation.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-4 md:pl-12">
              <h3 className="text-xl font-bold mb-2 uppercase tracking-widest">
                Global Shipping
              </h3>
              <p className="text-gray-600 leading-relaxed font-sans text-sm">
                A clean, accessible interface designed for the best possible
                user experience.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer is assumed to be styled similarly: black, white, and minimal */}
      <Footer />
    </div>
  );
};

export default Root;
