import React, { useEffect, useRef } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Sparkles, 
  Truck, 
  ShieldCheck, 
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    cartTotalCount,
    cartSubtotal,
    cartGrandTotal,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
    navigateTo,
    products,
    settings,
    addToCart
  } = useStore();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartDrawerOpen) {
        setIsCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartDrawerOpen, setIsCartDrawerOpen]);

  // Prevent background body scroll when drawer is open
  useEffect(() => {
    if (isCartDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartDrawerOpen]);

  // Free shipping calculation (threshold: Rs. 5,000 PKR)
  const FREE_SHIPPING_THRESHOLD = settings.freeShippingThreshold || 5000;
  const isFreeShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  // Find 1 luxury accessory product for 1-click upsell (e.g. Stole, Pin, or Accessory)
  const upsellProduct = products.find(
    (p) => 
      (p.category.includes('Stole') || p.category.includes('Pins') || p.category.includes('Accessories')) &&
      !cart.some((c) => c.product.id === p.id)
  ) || products[0];

  const handleCheckoutClick = () => {
    setIsCartDrawerOpen(false);
    navigateTo('checkout');
  };

  const handleViewCartClick = () => {
    setIsCartDrawerOpen(false);
    navigateTo('cart');
  };

  const handleExploreShop = () => {
    setIsCartDrawerOpen(false);
    navigateTo('shop');
  };

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none animate-fadeIn">
      {/* 1. Backdrop Scrim */}
      <div 
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* 2. Slide-Over Panel Container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          ref={drawerRef}
          className="w-screen max-w-md bg-[#FBF9F5] shadow-2xl flex flex-col border-l border-[#DFB76C]/40 transform transition-transform duration-300 ease-out"
        >
          {/* Header */}
          <div className="bg-[#042918] text-[#F5E5BE] px-5 py-4 border-b border-[#DFB76C]/30 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#063A22] border border-[#DFB76C]/40 flex items-center justify-center text-[#DFB76C]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold tracking-wide text-white">
                  Your Shopping Bag
                </h3>
                <span className="text-[11px] text-[#DFB76C] font-mono">
                  {cartTotalCount} {cartTotalCount === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 rounded-full text-white/80 hover:text-[#DFB76C] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter Bar */}
          <div className="bg-white border-b border-neutral-200 px-5 py-3 shadow-xs">
            {isFreeShipping ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#042918]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#042918] text-[#DFB76C]">
                  <Sparkles className="w-3 h-3" />
                </span>
                <span>
                  🎉 You've unlocked <strong className="text-[#042918]">FREE Express Courier Delivery</strong>!
                </span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-neutral-700 font-medium">
                  <span className="flex items-center gap-1.5 text-[#042918]">
                    <Truck className="w-3.5 h-3.5 text-[#DFB76C]" />
                    <span>Free Nationwide Express Delivery</span>
                  </span>
                  <span className="font-bold text-[#042918]">
                    Add {formatPrice(remainingForFreeShipping)}
                  </span>
                </div>
                {/* Progress track */}
                <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden border border-neutral-200">
                  <div 
                    className="h-full bg-gradient-to-r from-[#042918] via-[#0A3C26] to-[#DFB76C] transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 divide-y divide-neutral-200/80">
            {cart.length === 0 ? (
              /* Empty Bag State */
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#042918]/10 border border-[#DFB76C]/30 flex items-center justify-center text-[#042918] mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#042918]">
                  Your Shopping Bag is Empty
                </h4>
                <p className="text-xs text-neutral-500 mt-2 max-w-xs leading-relaxed">
                  Discover our bespoke Korean Nida abayas, silk stoles, and hand-embroidered evening robes.
                </p>
                <button
                  onClick={handleExploreShop}
                  className="mt-6 px-6 py-3 bg-[#042918] hover:bg-[#063A22] text-[#F5E5BE] text-xs font-bold uppercase tracking-wider rounded-sm border border-[#DFB76C] shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Explore 150+ Designs</span>
                  <ArrowRight className="w-4 h-4 text-[#DFB76C]" />
                </button>
              </div>
            ) : (
              /* Items List */
              <>
                <div className="space-y-4 pt-1">
                  {cart.map((item, idx) => {
                    const { product, selectedSize, selectedColor, quantity } = item;
                    const itemPrice = (product.discountPrice || product.price) * quantity;

                    return (
                      <div 
                        key={`${product.id}-${selectedSize}-${selectedColor}-${idx}`}
                        className="flex gap-3.5 pt-3 first:pt-0"
                      >
                        {/* Thumbnail */}
                        <div className="w-20 h-24 rounded-md overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200 shadow-xs relative">
                          <img
                            src={product.images[0] || product.image}
                            alt={product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="font-serif text-sm font-bold text-[#121212] leading-snug line-clamp-2">
                                {product.name}
                              </h5>
                              <button
                                onClick={() => removeFromCart(product.id, selectedSize, selectedColor)}
                                className="text-neutral-400 hover:text-red-700 transition-colors p-1 -mr-1 cursor-pointer"
                                aria-label="Remove item"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Size & Color Pills */}
                            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#042918]/10 text-[#042918] border border-[#042918]/20">
                                Size {selectedSize}
                              </span>
                              {selectedColor && (
                                <span className="text-[10px] uppercase font-medium px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200">
                                  {selectedColor}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Price & Quantity Adjuster */}
                          <div className="flex items-center justify-between mt-2 pt-1">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-neutral-300 rounded bg-white shadow-2xs">
                              <button
                                onClick={() => updateCartQuantity(product.id, selectedSize, selectedColor, quantity - 1)}
                                className="p-1 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono font-bold text-neutral-900">
                                {quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(product.id, selectedSize, selectedColor, quantity + 1)}
                                className="p-1 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Formatted Line Price */}
                            <span className="font-serif text-sm font-bold text-[#042918]">
                              {formatPrice(itemPrice)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Upsell Complementary Box */}
                {upsellProduct && (
                  <div className="pt-4 mt-2">
                    <div className="p-3 rounded-lg bg-white border border-[#DFB76C]/40 shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#042918] flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#DFB76C]" />
                          Complete The Silhouette
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          Popular Add-on
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={upsellProduct.images[0] || upsellProduct.image}
                            alt={upsellProduct.name}
                            className="w-10 h-12 object-cover rounded border border-neutral-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-neutral-900 truncate">
                              {upsellProduct.name}
                            </p>
                            <p className="text-[11px] font-bold text-[#042918]">
                              {formatPrice(upsellProduct.discountPrice || upsellProduct.price)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(upsellProduct, upsellProduct.sizes[0] || 'Standard', upsellProduct.colors[0] || 'Noir Black', 1)}
                          className="px-3 py-1.5 bg-[#042918] hover:bg-[#063A22] text-[#F5E5BE] text-[10px] font-bold uppercase rounded border border-[#DFB76C] shrink-0 transition-colors shadow-2xs cursor-pointer active:scale-95"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer Checkout Actions */}
          {cart.length > 0 && (
            <div className="bg-white border-t border-neutral-200 p-5 shadow-lg space-y-3">
              {/* Subtotal summary */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600 font-medium">Subtotal</span>
                <span className="font-serif text-lg font-bold text-[#042918]">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>Shipping & Taxes</span>
                <span>{isFreeShipping ? 'FREE' : 'Calculated at checkout'}</span>
              </div>

              {/* Primary Checkout CTA */}
              <button
                onClick={handleCheckoutClick}
                className="w-full py-3.5 bg-[#042918] hover:bg-[#063A22] text-[#F5E5BE] text-xs font-bold uppercase tracking-wider rounded-sm border border-[#DFB76C] shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 group"
              >
                <Lock className="w-3.5 h-3.5 text-[#DFB76C]" />
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#DFB76C] transition-transform group-hover:translate-x-1" />
              </button>

              {/* Secondary View Bag Link */}
              <button
                onClick={handleViewCartClick}
                className="w-full py-2 text-center text-xs text-[#042918] hover:text-[#063A22] font-semibold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View Full Bag & Apply Coupons</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Trust badges */}
              <div className="pt-2 border-t border-neutral-100 flex items-center justify-around text-[10px] text-neutral-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#042918]" />
                  Grade-A Korean Nida
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#042918]" />
                  Express 48h Courier
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#042918]" />
                  Encrypted Checkout
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
