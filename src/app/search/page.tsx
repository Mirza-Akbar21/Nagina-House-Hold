'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Search, ChevronRight, X, Sparkles } from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const results = useMemo(() => {
    if (!initialQuery.trim()) return [];
    const q = initialQuery.toLowerCase().trim();
    return products.filter((p) => {
      const match =
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);

      if (!match) return false;
      if (selectedCategory !== 'All' && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [initialQuery, selectedCategory]);

  // Categories present in results
  const resultCategories = useMemo(() => {
    if (!initialQuery.trim()) return [];
    const q = initialQuery.toLowerCase().trim();
    const allMatches = products.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
    const set = new Set<string>();
    allMatches.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [initialQuery]);

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-12">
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
          <span className="font-semibold text-charcoal-900">Search Results</span>
        </nav>

        {/* Big Search Header Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-warm-400 shadow-subtle mb-10">
          <div className="max-w-2xl mx-auto text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-charcoal-900 tracking-tight mb-2">
              Product Search
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-500">
              Search by product name, category, or household application.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto relative flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search peeler, spray wiper, cloth clips, toilet brush..."
                className="w-full pl-11 pr-10 py-3 text-sm rounded-2xl border border-warm-400 bg-warm-100 focus:bg-white focus:outline-none focus:border-forest-900 text-charcoal-900"
              />
              <Search className="w-5 h-5 text-charcoal-400 absolute left-3.5 top-3.5 pointer-events-none" />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3.5 top-3.5 text-charcoal-400 hover:text-charcoal-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-forest-900 hover:bg-forest-800 text-white rounded-2xl text-xs sm:text-sm font-semibold shadow-sm transition-all"
            >
              Search
            </button>
          </form>

          {/* Quick Search Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-charcoal-500">
            <span>Popular searches:</span>
            {['Bruno Slicer', 'Spray Wiper', 'Cloth Pegs', 'Bath Loofah', 'Toilet Brush', 'Solar Brush'].map(
              (term, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    router.push(`/search?q=${encodeURIComponent(term)}`);
                  }}
                  className="px-2.5 py-1 rounded-full bg-warm-200 hover:bg-warm-300 text-charcoal-700 text-[11px] font-medium transition-colors"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>

        {/* Results Info & Category Filter */}
        {initialQuery.trim() && (
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-warm-400 gap-4 mb-6">
              <div>
                <h2 className="text-lg font-display font-bold text-charcoal-900">
                  Search results for &quot;<span className="text-forest-900">{initialQuery}</span>&quot;
                </h2>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Found <strong>{results.length}</strong> matching products
                </p>
              </div>

              {/* Category Pills if results exist */}
              {resultCategories.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      selectedCategory === 'All'
                        ? 'bg-forest-900 text-white'
                        : 'bg-white border border-warm-400 text-charcoal-700 hover:bg-warm-200'
                    }`}
                  >
                    All ({products.filter((p) => p.name.toLowerCase().includes(initialQuery.toLowerCase()) || p.description.toLowerCase().includes(initialQuery.toLowerCase())).length})
                  </button>
                  {resultCategories.map((cat, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        selectedCategory === cat
                          ? 'bg-forest-900 text-white'
                          : 'bg-white border border-warm-400 text-charcoal-700 hover:bg-warm-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Results Grid or Empty State */}
            {results.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-warm-400 shadow-subtle max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-full bg-warm-200 text-charcoal-400 mx-auto flex items-center justify-center mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-lg text-charcoal-900 mb-2">
                  No matching products found
                </h3>
                <p className="text-xs text-charcoal-500 mb-6">
                  We couldn&apos;t find any items matching &quot;{initialQuery}&quot;. Please check the spelling or browse our departments.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex px-6 py-2.5 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
                >
                  Browse Full Shop
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-charcoal-500">Searching products...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
