import React, { useMemo, useState } from 'react';
import {
  Search,
  ShoppingCart,
  Star,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Sparkles,
  Globe,
  Headphones,
  Watch,
  Shirt,
  Flame,
  Wheat,
  BookOpen,
  Coffee,
  ShoppingBag,
  X,
  Info,
} from 'lucide-react';
import { useBhashaKit } from '../context/BhashaKitContext';
import { LANGUAGES_META } from '../data/caseStudyBaseline';
import { STOREFRONT_COPY } from '../data/storefrontTranslations';
import { SAMPLE_PRODUCTS } from '../data/productsData';
import { LanguageCode, Product } from '../types';

const CATEGORY_KEYS: Array<Product['category']> = [
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Grocery & Staples',
  'Books & Study',
];

function ProductArtwork({ iconName, gradient }: { iconName: string; gradient: string }) {
  const icons: Record<string, React.ReactNode> = {
    Headphones: <Headphones className="h-14 w-14 text-white/95" />,
    Watch: <Watch className="h-14 w-14 text-white/95" />,
    Shirt: <Shirt className="h-14 w-14 text-white/95" />,
    Flame: <Flame className="h-14 w-14 text-white/95" />,
    Wheat: <Wheat className="h-14 w-14 text-white/95" />,
    BookOpen: <BookOpen className="h-14 w-14 text-white/95" />,
    Coffee: <Coffee className="h-14 w-14 text-white/95" />,
    ShoppingBag: <ShoppingBag className="h-14 w-14 text-white/95" />,
  };
  return (
    <div
      className={`h-44 w-full rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
      <div className="absolute -left-6 -bottom-6 h-20 w-20 rounded-full bg-black/10" />
      {icons[iconName] ?? <ShoppingBag className="h-14 w-14 text-white/95" />}
    </div>
  );
}

export const StorefrontPage: React.FC = () => {
  const { activeLanguage, setActiveLanguage, cart, addToCart, updateCartQty, removeFromCart, clearCart } =
    useBhashaKit();

  const copy = STOREFRONT_COPY[activeLanguage];
  const activeMeta = LANGUAGES_META.find((l) => l.code === activeLanguage)!;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | Product['category']>('ALL');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [viewMode, setViewMode] = useState<'catalog' | 'cart' | 'checkout' | 'confirmed'>('catalog');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Checkout state
  const [customerName, setCustomerName] = useState('Aarav Deshmukh');
  const [phone, setPhone] = useState('9876543210');
  const [address, setAddress] = useState('42 MG Road, Shivaji Nagar');
  const [cityPincode, setCityPincode] = useState('Pune - 411005');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string>('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_PRODUCTS.filter((p) => {
      const catOk = selectedCategory === 'ALL' || p.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.names[activeLanguage].toLowerCase().includes(q) ||
        p.names.en.toLowerCase().includes(q) ||
        p.descriptions[activeLanguage].toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, activeLanguage]);

  const cartDetails = useMemo(() => {
    return cart
      .map((item) => {
        const product = SAMPLE_PRODUCTS.find((p) => p.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((x): x is { product: Product; quantity: number } => x !== null);
  }, [cart]);

  const totalItems = cartDetails.reduce((acc, i) => acc + i.quantity, 0);
  const subtotalINR = cartDetails.reduce((acc, i) => acc + i.product.priceINR * i.quantity, 0);

  const handleAddToCart = (id: string) => {
    addToCart(id);
    setRecentlyAddedId(id);
    setTimeout(() => setRecentlyAddedId(null), 1300);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 10 || !address.trim() || !cityPincode.trim()) {
      setCheckoutError('Please complete all required delivery details (10-digit mobile number).');
      return;
    }
    setCheckoutError(null);
    const id = `BK-${activeLanguage.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderId(id);
    clearCart();
    setViewMode('confirmed');
  };

  const getMtBadgeLabel = (mtStatus: Product['mtStatus']) => {
    if (activeLanguage === 'en' || activeLanguage === 'hi') return copy.baselineLabel;
    return mtStatus === 'MT + Human Verified' ? copy.mtVerifiedLabel : copy.mtDraftLabel;
  };

  return (
    <div className="space-y-6 text-slate-900">
      {/* Sample / Demo Notice Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-blue-900">
        <div className="flex items-center gap-2 font-medium">
          <Info className="h-4 w-4 text-blue-600 shrink-0" />
          <span>{copy.demoBanner}</span>
        </div>
        <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-blue-700 border border-blue-200">
          {copy.activeScriptLabel}: {activeMeta.script} ({activeMeta.code.toUpperCase()})
        </span>
      </div>

      {/* Storefront Top Navigation & 8-Language Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => {
              setSelectedProduct(null);
              setViewMode('catalog');
            }}
            className="flex items-center gap-3 text-left group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">
                {copy.brandTagline}
              </h1>
              <p className="text-xs text-slate-500">
                {activeMeta.nativeName} • {activeMeta.name}
              </p>
            </div>
          </button>

          {/* Search Bar */}
          <div className="flex-1 min-w-[240px] max-w-md relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (viewMode !== 'catalog') setViewMode('catalog');
                setSelectedProduct(null);
              }}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Cart Button */}
          <button
            onClick={() => {
              setSelectedProduct(null);
              setViewMode('cart');
            }}
            className="inline-flex items-center gap-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{copy.cartTitle}</span>
            <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-bold text-white">
              {totalItems}
            </span>
          </button>
        </div>

        {/* 8-Language Selector Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
            <Globe className="h-3.5 w-3.5 text-blue-600" />
            {copy.languageLabel}:
          </span>
          {LANGUAGES_META.map((lang) => {
            const isSelected = lang.code === activeLanguage;
            return (
              <button
                key={lang.code}
                onClick={() => setActiveLanguage(lang.code as LanguageCode)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{lang.nativeName}</span>
                <span className={`ml-1.5 text-[10px] ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                  ({lang.code.toUpperCase()})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW: ORDER CONFIRMED */}
      {viewMode === 'confirmed' && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm max-w-2xl mx-auto">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">{copy.orderConfirmedTitle}</h2>
          <p className="mt-2 text-sm text-slate-600">{copy.orderConfirmedSubtitle}</p>
          <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4 inline-block text-left space-y-1 text-sm">
            <p>
              <span className="text-slate-500">{copy.orderIdLabel}:</span>{' '}
              <strong className="font-mono text-slate-900">{confirmedOrderId}</strong>
            </p>
            <p className="text-slate-600">{copy.estimatedDeliveryLabel}</p>
          </div>
          <div className="mt-6">
            <button
              onClick={() => setViewMode('catalog')}
              className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition"
            >
              {copy.backToStoreBtn}
            </button>
          </div>
        </div>
      )}

      {/* VIEW: CHECKOUT */}
      {viewMode === 'checkout' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handlePlaceOrder}
            className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">{copy.checkoutTitle}</h2>
              <button
                type="button"
                onClick={() => setViewMode('cart')}
                className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {copy.cartTitle}
              </button>
            </div>

            {checkoutError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-medium text-rose-700">
                {checkoutError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{copy.fullNameLabel}</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{copy.phoneLabel}</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{copy.addressLabel}</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{copy.cityPincodeLabel}</label>
              <input
                type="text"
                value={cityPincode}
                onChange={(e) => setCityPincode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">{copy.paymentMethodLabel}</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'upi' as const, label: copy.upiOption },
                  { id: 'card' as const, label: copy.cardOption },
                  { id: 'cod' as const, label: copy.codOption },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`rounded-xl border px-3 py-3 text-xs font-semibold text-left transition ${
                      paymentMethod === opt.id
                        ? 'border-blue-600 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-sm font-bold text-white shadow-md transition"
            >
              {copy.placeOrderBtn} • ₹{subtotalINR.toLocaleString('en-IN')}
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm h-fit space-y-4">
            <h3 className="text-sm font-bold text-slate-900">{copy.cartTitle}</h3>
            <div className="divide-y divide-slate-100">
              {cartDetails.map(({ product, quantity }) => (
                <div key={product.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 truncate">{product.names[activeLanguage]}</p>
                    <p className="text-slate-500">
                      {copy.quantityLabel}: {quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-slate-900 shrink-0">
                    ₹{(product.priceINR * quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{copy.subtotalLabel}</span>
                <span>₹{subtotalINR.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>{copy.deliveryLabel}</span>
                <span>{copy.freeDelivery}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-base pt-2 border-t border-slate-100">
                <span>{copy.totalLabel}</span>
                <span>₹{subtotalINR.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CART */}
      {viewMode === 'cart' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-xl font-bold text-slate-900">{copy.cartTitle}</h2>
            <button
              onClick={() => setViewMode('catalog')}
              className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.backToCatalog}
            </button>
          </div>

          {cartDetails.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <ShoppingCart className="h-12 w-12 text-slate-300 mx-auto" />
              <p className="text-sm text-slate-600 max-w-md mx-auto">{copy.emptyCart}</p>
              <button
                onClick={() => setViewMode('catalog')}
                className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition"
              >
                {copy.continueShopping}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 divide-y divide-slate-100">
                {cartDetails.map(({ product, quantity }) => (
                  <div key={product.id} className="py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${product.imageGradient} shrink-0 flex items-center justify-center text-white font-bold text-xs`}>
                        {product.sku.slice(3, 5)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900">{product.names[activeLanguage]}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          ₹{product.priceINR.toLocaleString('en-IN')} • {copy.categories[product.category]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50">
                        <button
                          onClick={() => updateCartQty(product.id, quantity - 1)}
                          className="p-2 text-slate-600 hover:text-slate-900"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-semibold">{quantity}</span>
                        <button
                          onClick={() => updateCartQty(product.id, quantity + 1)}
                          className="p-2 text-slate-600 hover:text-slate-900"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="w-20 text-right text-sm font-bold text-slate-900">
                        ₹{(product.priceINR * quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title={copy.removeLabel}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 h-fit space-y-3">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>{copy.subtotalLabel}</span>
                  <span>₹{subtotalINR.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-emerald-600 font-medium">
                  <span>{copy.deliveryLabel}</span>
                  <span>{copy.freeDelivery}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                  <span>{copy.totalLabel}</span>
                  <span>₹{subtotalINR.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => setViewMode('checkout')}
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-sm font-bold text-white shadow-sm transition"
                >
                  {copy.proceedToCheckout}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW: PRODUCT DETAIL */}
      {viewMode === 'catalog' && selectedProduct && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
          <button
            onClick={() => setSelectedProduct(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {copy.backToCatalog}
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div
                className={`h-72 rounded-2xl bg-gradient-to-br ${selectedProduct.imageGradient} flex items-center justify-center shadow-inner`}
              >
                <ProductArtwork iconName={selectedProduct.iconName} gradient={selectedProduct.imageGradient} />
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs">
                <span className="font-mono text-slate-500">SKU: {selectedProduct.sku}</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  {getMtBadgeLabel(selectedProduct.mtStatus)}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {copy.categories[selectedProduct.category]}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 leading-snug">
                {selectedProduct.names[activeLanguage]}
              </h2>

              <div className="flex items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 font-semibold text-amber-700 border border-amber-200">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  {selectedProduct.rating}
                </span>
                <span className="text-slate-500">
                  {selectedProduct.reviewsCount.toLocaleString()} {copy.reviewsLabel}
                </span>
                <span className="text-emerald-600 font-semibold">• {copy.inStock}</span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-slate-900">
                  ₹{selectedProduct.priceINR.toLocaleString('en-IN')}
                </span>
                <span className="text-base text-slate-400 line-through">
                  ₹{selectedProduct.originalPriceINR.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {copy.priceSavings} ₹{(selectedProduct.originalPriceINR - selectedProduct.priceINR).toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  {copy.descriptionTitle}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700">
                  {selectedProduct.descriptions[activeLanguage]}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {copy.highlightsTitle}
                </h3>
                <ul className="space-y-1.5">
                  {selectedProduct.highlights[activeLanguage].map((h, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => handleAddToCart(selectedProduct.id)}
                  className="flex-1 min-w-[180px] rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-md transition"
                >
                  {recentlyAddedId === selectedProduct.id ? copy.addedToCart : copy.addToCart}
                </button>
                <button
                  onClick={() => {
                    addToCart(selectedProduct.id);
                    setSelectedProduct(null);
                    setViewMode('cart');
                  }}
                  className="rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-800 transition"
                >
                  {copy.proceedToCheckout}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CATALOG */}
      {viewMode === 'catalog' && !selectedProduct && (
        <>
          {/* Hero */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-6 sm:p-8 text-white shadow-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.heroBadge}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">{copy.heroTitle}</h2>
            <p className="mt-1.5 text-sm text-blue-100 max-w-2xl leading-relaxed">{copy.heroSubtitle}</p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition border ${
                selectedCategory === 'ALL'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {copy.allCategories}
            </button>
            {CATEGORY_KEYS.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition border ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {copy.categories[cat]}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
              <p className="text-sm font-medium text-slate-600">{copy.noProductsFound}</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('ALL');
                }}
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
              >
                {copy.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative">
                      <ProductArtwork iconName={product.iconName} gradient={product.imageGradient} />
                      <span
                        className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs ${
                          product.mtStatus === 'MT Draft (In Review)' &&
                          activeLanguage !== 'en' &&
                          activeLanguage !== 'hi'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-white/95 text-slate-800'
                        }`}
                      >
                        {getMtBadgeLabel(product.mtStatus)}
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-medium text-indigo-600">{copy.categories[product.category]}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          {product.rating}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.5rem]">
                        {product.names[activeLanguage]}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {product.descriptions[activeLanguage]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-slate-900">
                        ₹{product.priceINR.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{product.originalPriceINR.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAddToCart(product.id)}
                        className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 px-3 py-2 text-xs font-bold text-white transition"
                      >
                        {recentlyAddedId === product.id ? copy.addedToCart : copy.addToCart}
                      </button>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition"
                      >
                        {copy.viewDetails}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
