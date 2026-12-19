import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/data/categories';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { ChevronRight, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  const staticSlugs = new Set<string>();
  categories.forEach((cat) => staticSlugs.add(cat.slug));
  staticSlugs.add('cleaning-products');
  staticSlugs.add('bathroom-accessories');
  staticSlugs.add('spearers-and-pumps');
  return Array.from(staticSlugs).map((slug) => ({ slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (p) => p.category.toLowerCase() === category.name.toLowerCase()
  );

  return (
    <div className="bg-[#FCFCFA] min-h-screen pb-20">
      {/* Category Hero Banner */}
      <section className="bg-gradient-to-b from-warm-200 to-warm-100/60 border-b border-warm-400 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-6">
            <Link href="/" className="hover:text-forest-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <Link href="/shop" className="hover:text-forest-900 transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
            <span className="font-semibold text-forest-900">{category.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900 text-white text-[11px] font-semibold mb-4">
                <Sparkles className="w-3 h-3 text-sage-300" />
                <span>Department Collection</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal-900 tracking-tight mb-4">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-charcoal-600 max-w-2xl leading-relaxed mb-6">
                {category.description}
              </p>

              {/* Subcategories Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs text-charcoal-500 font-semibold mr-1">Subcategories:</span>
                {category.subcategories.map((sub, i) => (
                  <Link
                    key={i}
                    href={`/shop?category=${encodeURIComponent(category.name)}&sub=${encodeURIComponent(sub)}`}
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-forest-900 hover:text-white text-charcoal-700 text-xs font-semibold border border-warm-400 shadow-subtle transition-all duration-200"
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            </div>

            {/* Featured Image */}
            <div className="lg:col-span-4 hidden lg:flex justify-end">
              <div className="relative w-64 h-64 aspect-square bg-[#F4EFEA] rounded-3xl border border-warm-400 shadow-premium overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="w-full h-full object-cover object-center"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-warm-400 text-xs text-charcoal-500">
          <span>
            Showing all <strong>{categoryProducts.length}</strong> items in <strong>{category.name}</strong>
          </span>
          <Link
            href={`/shop?category=${encodeURIComponent(category.name)}`}
            className="font-semibold text-forest-800 hover:text-forest-900 hover:underline flex items-center gap-1"
          >
            Apply advanced filters
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-warm-400 p-10 sm:p-14 text-center shadow-subtle">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-charcoal-900 mb-2">
              {category.name} Products Coming Soon
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-500 max-w-md mx-auto mb-6">
              We are currently updating our {category.name.toLowerCase()} lineup. Please contact us on WhatsApp for availability or browse our other collections.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-forest-900 hover:bg-forest-800 text-white rounded-full text-xs font-bold shadow-sm transition-colors"
            >
              Browse All Products
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categoryProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
        )}

        {/* Wholesale callout banner */}
        <div className="mt-16 p-8 bg-forest-900 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-800 flex items-center justify-center flex-shrink-0 text-sage-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Need bulk carton supply for {category.name}?
              </h3>
              <p className="text-xs text-forest-200">
                Direct factory pricing and volume dispatch available for commercial buyers, wholesalers, and supermarkets across Pakistan.
              </p>
            </div>
          </div>
          <Link
            href="/wholesale"
            className="flex-shrink-0 px-6 py-3 bg-accent text-charcoal-900 bg-[#82A88B] hover:bg-[#72987a] rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            Request B2B Wholesale Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
