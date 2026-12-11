'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { X, ShoppingBag, Trash2, ArrowRight, Tag, Sparkles, Check } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getShipping,
    getDiscountAmount,
    getGrandTotal,
    getTotalItems,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useCartStore();
  const { addToast } = useUIStore();

  const [inputCode, setInputCode] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const discount = getDiscountAmount();
  const total = getGrandTotal();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 3000;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = applyPromoCode(inputCode);
    if (res.success) {
      addToast(res.message, 'success');
      setInputCode('');
      setPromoError('');
    } else {
      setPromoError(res.message);
    }
  };

  const handleCheckout = () => {
    closeCart();
    router.push('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-warm-400 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="px-6 py-5 border-b border-warm-400 flex items-center justify-between bg-warm-200/40">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-forest-900" />
              <h2 className="text-lg font-display font-bold text-charcoal-900">Shopping Cart</h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-forest-100 text-forest-900">
                {totalItems}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-xl hover:bg-warm-300 text-charcoal-500 hover:text-charcoal-900 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3 bg-forest-50/70 border-b border-forest-100 text-xs">
            {subtotal >= freeShippingThreshold ? (
              <div className="flex items-center gap-1.5 font-medium text-forest-800">
                <Sparkles className="w-4 h-4 text-forest-700 flex-shrink-0" />
                <span>You unlocked <strong>FREE Standard Delivery</strong> across Pakistan!</span>
              </div>
            ) : (
              <div>
                <p className="text-charcoal-600 mb-1.5">
                  Add <strong>₨ {(freeShippingThreshold - subtotal).toLocaleString()}</strong> more to qualify for <strong>FREE Delivery</strong>
                </p>
                <div className="w-full bg-forest-200/60 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-forest-900 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-warm-200 flex items-center justify-center text-charcoal-300 mb-4">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-charcoal-900 text-lg mb-1">Your cart is empty</h3>
              <p className="text-xs text-charcoal-500 max-w-xs mb-6">
                Discover quality household essentials, cleaning wipers, and bathroom accessories.
              </p>
              <button
                onClick={() => {
                  closeCart();
                  router.push('/shop');
                }}
                className="px-6 py-2.5 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all active:scale-95"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto divide-y divide-warm-300 px-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-4 flex gap-4 items-center">
                  {/* Thumbnail */}
                  <Link
                    href={`/product/${product.id}`}
                    onClick={closeCart}
                    className="relative w-20 h-20 rounded-xl bg-[#F4EFEA] flex-shrink-0 border border-warm-400/80 overflow-hidden"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="w-full h-full object-cover object-center"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${product.id}`}
                      onClick={closeCart}
                      className="font-medium text-xs sm:text-sm text-charcoal-900 hover:text-forest-900 line-clamp-2 leading-tight mb-1"
                    >
                      {product.name}
                    </Link>
                    <div className="text-xs font-bold text-forest-900 mb-2">
                      ₨ {(product.price || 0).toLocaleString()}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-warm-400 rounded-lg bg-warm-200/50 p-0.5">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded text-charcoal-600 hover:bg-white text-xs font-bold"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-7 text-center font-semibold text-xs text-charcoal-900">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded text-charcoal-600 hover:bg-white text-xs font-bold"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-charcoal-400 hover:text-red-600 p-1 rounded transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-warm-400 bg-warm-200/30 space-y-4">
              {/* Promo Code Input */}
              {promoCode ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-forest-50 border border-forest-200 text-xs">
                  <div className="flex items-center gap-1.5 text-forest-900 font-medium">
                    <Tag className="w-3.5 h-3.5 text-forest-700" />
                    <span>Coupon <strong>{promoCode}</strong> applied</span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-xs text-red-600 hover:underline font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    placeholder="Coupon code (e.g. WELCOME10)"
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-warm-400 focus:outline-none focus:border-forest-900 bg-white"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-charcoal-800 hover:bg-charcoal-900 text-white rounded-xl text-xs font-semibold transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoError && <p className="text-[11px] text-red-600">{promoError}</p>}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-charcoal-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-charcoal-900">₨ {subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-forest-700">
                    <span>Discount</span>
                    <span className="font-semibold">- ₨ {discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-charcoal-900">
                    {shipping === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase text-[11px]">FREE</span>
                    ) : (
                      `₨ ${shipping}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold text-charcoal-900 pt-2 border-t border-warm-400">
                  <span>Total Amount</span>
                  <span className="text-forest-900">₨ {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-sm font-semibold shadow-premium transition-all active:scale-95"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full block text-center py-2 text-xs font-semibold text-charcoal-600 hover:text-forest-900 hover:underline"
                >
                  View Complete Shopping Cart
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
