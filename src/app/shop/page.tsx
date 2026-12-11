'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { ProductCard } from '@/components/product/ProductCard';
import {
  SlidersHorizontal,
  ChevronRight,
  RotateCcw,
  Check,
  Search,
  X,
} from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSubcategory = searchParams.get('sub') || 'All';
  const initialFilter = searchParams.get('filter') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(initialSubcategory);
  const [sortBy, setSortBy] = useState<string>(
    initialFilter === 'bestseller' ? 'bestseller' : initialFilter === 'featured' ? 'featured' : 'featured'
  );
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [displayCount, setDisplayCount] = useState<number>(16);

  // Available subcategories for the selected category
  const availableSubcategories = useMemo(() => {
    if (selectedCategory === 'All') {
      const subs = new Set<string>();
      products.forEach((p) => subs.add(p.subcategory));
      return Array.from(subs);
    }
    const catObj = categories.find((c) => c.name.toLowerCase() === selectedCategory.toLowerCase());
    return catObj ? catObj.subcategories : [];
  }, [selectedCategory]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'All' && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
        // Subcategory filter
        if (selectedSubcategory !== 'All' && p.subcategory.toLowerCase() !== selectedSubcategory.toLowerCase()) {
          return false;
        }
        // In Stock filter
        if (inStockOnly && !p.inStock) {
          return false;
        }
        // In-shop keyword search
        if (searchFilter.trim()) {
          const q = searchFilter.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'alpha-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'alpha-desc') return b.name.localeCompare(a.name);
        if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        return 0; // default featured
      });
  }, [selectedCategory, selectedSubcategory, inStockOnly, searchFilter, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedSubcategory('All');
    setInStockOnly(false);
    setSearchFilter('');
    setSortBy('featured');
    setDisplayCount(16);
  };

  const visibleProducts = filteredProducts.slice(0, displayCount);

  return (
    <div className="bg-[#FCFCFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-6">
          <Link href="/" className="hover:text-forest-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
          <span className="font-semibold text-charcoal-900">Shop All Products</span>
          {selectedCategory !== 'All' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" />
              <span className="text-forest-800 font-semibold">{selectedCategory}</span>
            </>
          )}
        </nav>

        {/* Page Title & Controls Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-warm-400 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal-900 tracking-tight mb-2">
              {selectedCategory === 'All' ? 'All Products Collection' : selectedCategory}
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-500 max-w-xl">
              Browse our complete collection of {products.length} household essentials, cleaning wipers, kitchen accessories, and bath loofahs.
            </p>
          </div>

          {/* Mobile Filter Toggle & Desktop Sorting Dropdown */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-warm-400 rounded-xl text-xs font-semibold text-charcoal-800 shadow-subtle hover:bg-warm-100"
            >
              <SlidersHorizontal className="w-4 h-4 text-forest-900" />
              Filters
              {selectedCategory !== 'All' || selectedSubcategory !== 'All' ? (
                <span className="w-2 h-2 rounded-full bg-forest-900" />
              ) : null}
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs text-charcoal-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-warm-400 bg-white text-charcoal-900 focus:outline-none focus:border-forest-900 shadow-subtle cursor-pointer"
              >
                <option value="featured">Featured Collection</option>
                <option value="bestseller">Best Selling</option>
                <option value="rating">Highest Rated</option>
                <option value="alpha-asc">Alphabetical (A - Z)</option>
                <option value="alpha-desc">Alphabetical (Z - A)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white p-6 rounded-3xl border border-warm-400 shadow-subtle sticky top-28 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-warm-300">
              <span className="font-display font-bold text-sm text-charcoal-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-forest-900" />
                Filter Products
              </span>
              <button
                onClick={resetFilters}
                className="text-[11px] text-charcoal-500 hover:text-forest-900 flex items-center gap-1 font-semibold transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Keyword Search within Shop */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-2">
                Quick Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter by keyword..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-warm-400 bg-warm-100 focus:outline-none focus:border-forest-900"
                />
                <Search className="w-3.5 h-3.5 text-charcoal-400 absolute left-2.5 top-2.5" />
                {searchFilter && (
                  <button
                    onClick={() => setSearchFilter('')}
                    className="absolute right-2.5 top-2.5 text-charcoal-400 hover:text-charcoal-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-2.5">
                Categories
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSubcategory('All');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'All'
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-charcoal-700 hover:bg-warm-200'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] opacity-75">{products.length}</span>
                </button>

                {categories.map((c) => {
                  const count = products.filter(
                    (p) => p.category.toLowerCase() === c.name.toLowerCase()
                  ).length;
                  const isSelected = selectedCategory.toLowerCase() === c.name.toLowerCase();

                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCategory(c.name);
                        setSelectedSubcategory('All');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        isSelected
                          ? 'bg-forest-900 text-white font-semibold shadow-sm'
                          : 'text-charcoal-700 hover:bg-warm-200'
                      }`}
                    >
                      <span className="truncate">{c.name}</span>
                      <span className="text-[10px] opacity-75">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subcategories (if specific category or all) */}
            {availableSubcategories.length > 0 && (
              <div className="pt-4 border-t border-warm-300">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-2.5">
                  Subcategory
                </label>
                <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                  <button
                    onClick={() => setSelectedSubcategory('All')}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${
                      selectedSubcategory === 'All'
                        ? 'text-forest-900 font-bold bg-forest-50'
                        : 'text-charcoal-600 hover:text-charcoal-900'
                    }`}
                  >
                    All Subcategories
                  </button>
                  {availableSubcategories.map((sub, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${
                        selectedSubcategory === sub
                          ? 'text-forest-900 font-bold bg-forest-50'
                          : 'text-charcoal-600 hover:text-charcoal-900'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* In Stock Toggle */}
            <div className="pt-4 border-t border-warm-300">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-forest-900 focus:ring-forest-900 accent-forest-900"
                />
                <span className="text-xs font-medium text-charcoal-800">In Stock Items Only</span>
              </label>
            </div>
          </aside>

          {/* Main Product Grid */}
          <main className="lg:col-span-9">
            {/* Active Filters Pill Strip */}
            {(selectedCategory !== 'All' || selectedSubcategory !== 'All' || searchFilter) && (
              <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-white rounded-2xl border border-warm-400">
                <span className="text-xs text-charcoal-500 font-medium">Active filters:</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-forest-50 text-forest-900 text-xs font-semibold">
                    Category: {selectedCategory}
                    <button onClick={() => setSelectedCategory('All')}>
                      <X className="w-3 h-3 hover:text-red-600" />
                    </button>
                  </span>
                )}
                {selectedSubcategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-forest-50 text-forest-900 text-xs font-semibold">
                    Sub: {selectedSubcategory}
                    <button onClick={() => setSelectedSubcategory('All')}>
                      <X className="w-3 h-3 hover:text-red-600" />
                    </button>
                  </span>
                )}
                {searchFilter && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-forest-50 text-forest-900 text-xs font-semibold">
                    &quot;{searchFilter}&quot;
                    <button onClick={() => setSearchFilter('')}>
                      <X className="w-3 h-3 hover:text-red-600" />
                    </button>
                  </span>
                )}
                <button
                  onClick={resetFilters}
                  className="text-xs text-red-600 font-semibold hover:underline ml-auto"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results Count */}
            <div className="flex items-center justify-between text-xs text-charcoal-500 mb-6">
              <span>
                Showing <strong>{visibleProducts.length}</strong> of <strong>{filteredProducts.length}</strong> products
              </span>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-warm-400 shadow-subtle">
                <div className="w-16 h-16 rounded-full bg-warm-200 text-charcoal-400 mx-auto flex items-center justify-center mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-lg text-charcoal-900 mb-2">
                  No matching products found
                </h3>
                <p className="text-xs text-charcoal-500 max-w-sm mx-auto mb-6">
                  We couldn&apos;t find any items matching your selected filters. Try broadening your price range or resetting filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-sm hover:bg-forest-800 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                {/* 4 cols on desktop, 3 on md, 2 on mobile */}
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {visibleProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} priority={i < 4} />
                  ))}
                </div>

                {/* Load More Button */}
                {visibleProducts.length < filteredProducts.length && (
                  <div className="mt-12 text-center">
                    <button
                      onClick={() => setDisplayCount((c) => c + 16)}
                      className="px-8 py-3.5 bg-forest-900 hover:bg-forest-800 text-white rounded-2xl text-xs font-bold shadow-premium transition-all hover:scale-105 active:scale-95"
                    >
                      Load More Products ({filteredProducts.length - visibleProducts.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer Overlay */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm"
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-10 animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-warm-400">
                <h3 className="font-display font-bold text-base text-charcoal-900">Filter Products</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 text-charcoal-500 hover:text-charcoal-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-2">
                  Category
                </label>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedSubcategory('All');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                      selectedCategory === 'All' ? 'bg-forest-900 text-white' : 'text-charcoal-700'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCategory(c.name);
                        setSelectedSubcategory('All');
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs ${
                        selectedCategory.toLowerCase() === c.name.toLowerCase()
                          ? 'bg-forest-900 text-white font-semibold'
                          : 'text-charcoal-700'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-warm-400 space-y-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-forest-900 text-white rounded-xl text-xs font-bold"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
              <button
                onClick={resetFilters}
                className="w-full py-2.5 bg-warm-200 text-charcoal-700 rounded-xl text-xs font-semibold"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-charcoal-500">Loading products...</div>}>
      <ShopContent />
    </Suspense>
  );
}
