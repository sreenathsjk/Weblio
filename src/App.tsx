import React, { useState, useEffect } from 'react';
import { Product, LicenseOption, Order, Review, PreSaleQuestion, User, UserRole } from './types';
import { INITIAL_PRODUCTS } from './data/seedProducts';
import { Navbar } from './components/Navbar';
import { SidebarNavigation } from './components/SidebarNavigation';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PaymentModal } from './components/PaymentModal';
import { SecureDownloadModal } from './components/SecureDownloadModal';
import { SellerDashboard } from './components/SellerDashboard';
import { BuyerOrdersHub } from './components/BuyerOrdersHub';
import { SafetyAuditQueue } from './components/SafetyAuditQueue';
import { FaqHub } from './components/FaqHub';
import { PlatformFeaturesHub, FeatureTab } from './components/PlatformFeaturesHub';
import { AuthModal } from './components/AuthModal';
import { TypewriterHeadline } from './components/TypewriterHeadline';
import { 
  Code2, ShieldCheck, Zap, Sparkles, Filter, SlidersHorizontal, ArrowUpDown, 
  Search, CheckCircle2, Lock, FileCode, Users
} from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('weblio_user') || localStorage.getItem('codebazaar_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Theme State (Dark / Light)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('weblio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
      // ignore
    }
    return 'dark';
  });

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('weblio_theme', next);
      } catch (e) {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('signup');
  const [authModalRole, setAuthModalRole] = useState<UserRole>('seller');
  const [authNotice, setAuthNotice] = useState<string | undefined>(undefined);

  const handleOpenAuthModal = (mode: 'login' | 'signup' = 'signup', role: UserRole = 'seller', notice?: string) => {
    setAuthModalMode(mode);
    setAuthModalRole(role);
    setAuthNotice(notice);
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('weblio_user');
    localStorage.removeItem('codebazaar_user');
    setCurrentUser(null);
  };

  const handleSellerAccess = () => {
    if (!currentUser) {
      handleOpenAuthModal('signup', 'seller', 'Every seller must first sign up or log in before listing products.');
    } else if (currentUser.role !== 'seller') {
      handleOpenAuthModal('signup', 'seller', 'Your account is currently set to Buyer. Switch or register as a Seller to list code.');
    } else {
      setActiveView('seller');
    }
  };
  
  // Navigation & Filtering State
  const [activeView, setActiveView] = useState<'browse' | 'orders' | 'seller' | 'audit' | 'faq' | 'features'>('browse');
  const [featureTab, setFeatureTab] = useState<FeatureTab>('malware');
  const [currentCategory, setCurrentCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTechStack, setSelectedTechStack] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<string>('newest');

  // Sidebar state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productReviews, setProductReviews] = useState<Review[]>([]);
  const [productQA, setProductQA] = useState<PreSaleQuestion[]>([]);

  // Checkout State
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<LicenseOption | null>(null);

  // Download Hub Modal State
  const [activeOrderDownload, setActiveOrderDownload] = useState<Order | null>(null);

  // Orders count badge state
  const [ordersCount, setOrdersCount] = useState<number>(1);

  // Client-side filtering fallback for static deployments (e.g. Vercel)
  const applyClientSideFilters = () => {
    let list = [...INITIAL_PRODUCTS];
    if (currentCategory !== 'All') {
      list = list.filter(p => p.category === currentCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))
      );
    }
    if (selectedTechStack !== 'All') {
      list = list.filter(p => p.techStack.includes(selectedTechStack));
    }
    list = list.filter(p => p.price <= maxPrice);

    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      list.sort((a, b) => b.salesCount - a.salesCount);
    }
    setProducts(list);
  };

  // Fetch Products with filters
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const params = new URLSearchParams();
      if (currentCategory !== 'All') params.append('category', currentCategory);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (selectedTechStack !== 'All') params.append('techStack', selectedTechStack);
      params.append('maxPrice', maxPrice.toString());
      params.append('sortBy', sortBy);

      const res = await fetch(`/api/products?${params.toString()}`);
      const contentType = res.headers.get("content-type");
      if (res.ok && contentType && contentType.includes("application/json")) {
        const data = await res.json();
        if (data.products && Array.isArray(data.products)) {
          if (data.products.length > 0) {
            setProducts(data.products);
            setLoadingProducts(false);
            return;
          } else {
            // Check if user has active filters
            const hasActiveFilters = currentCategory !== 'All' || searchQuery.trim() !== '' || selectedTechStack !== 'All' || maxPrice < 50000;
            if (hasActiveFilters) {
              setProducts([]);
              setLoadingProducts(false);
              return;
            }
          }
        }
      }
      applyClientSideFilters();
    } catch (err) {
      console.warn('Backend API unavailable, using client-side fallback:', err);
      applyClientSideFilters();
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentCategory, searchQuery, selectedTechStack, maxPrice, sortBy]);

  // Deep-linking support for shared product URLs (?product=prod-X)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const productIdParam = urlParams.get('product');
    if (productIdParam && products.length > 0 && !selectedProduct) {
      const match = products.find(p => p.id === productIdParam);
      if (match) {
        handleSelectProduct(match);
      }
    }
  }, [products]);

  // Fetch full details for a product modal
  const handleSelectProduct = async (product: Product) => {
    try {
      const res = await fetch(`/api/products/${product.id}`);
      const contentType = res.headers.get("content-type");
      if (res.ok && contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setSelectedProduct(data.product || product);
        setProductReviews(data.reviews || []);
        setProductQA(data.qa || []);
      } else {
        setSelectedProduct(product);
      }
    } catch (err) {
      setSelectedProduct(product);
    }
  };

  // Direct Buy trigger
  const handleBuyNowDirect = (product: Product) => {
    setCheckoutProduct(product);
    setSelectedLicense(product.licenses[0]);
  };

  // Buy trigger from Detail Modal
  const handleBuyNowFromModal = (product: Product, lic: LicenseOption) => {
    setSelectedProduct(null);
    setCheckoutProduct(product);
    setSelectedLicense(lic);
  };

  // On Checkout Success
  const handlePaymentSuccess = (order: Order) => {
    setCheckoutProduct(null);
    setSelectedLicense(null);
    setActiveOrderDownload(order);
    setOrdersCount(prev => prev + 1);
    fetchProducts(); // update sales count
  };

  // Ask Question Handler
  const handleAskQuestion = async (questionText: string) => {
    if (!selectedProduct) return;
    try {
      const res = await fetch('/api/qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          askerName: 'Developer',
          question: questionText
        })
      });
      const data = await res.json();
      if (res.ok && data.qa) {
        setProductQA(prev => [data.qa, ...prev]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Review Handler
  const handleAddReview = async (rating: number, commentText: string) => {
    if (!selectedProduct) return;
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          buyerName: 'Verified Buyer',
          rating,
          comment: commentText
        })
      });
      const data = await res.json();
      if (res.ok && data.review) {
        setProductReviews(prev => [data.review, ...prev]);
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-[#1dbf73] selection:text-white flex flex-col transition-colors duration-200 ${
      theme === 'dark' ? 'bg-[#0b0f17] text-gray-100 dark' : 'bg-gray-50 text-gray-900'
    }`}>
      
      {/* Top Header Navbar */}
      <Navbar
        currentCategory={currentCategory}
        onSelectCategory={setCurrentCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenSellModal={handleSellerAccess}
        ordersCount={ordersCount}
        onToggleSidebar={() => setIsMobileMenuOpen(prev => !prev)}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Layout Body with Collapsible Desktop Sidebar & Main View */}
      <div className="flex-1 flex w-full relative">
        <SidebarNavigation
          activeView={activeView}
          setActiveView={(v) => {
            if (v === 'seller') {
              handleSellerAccess();
            } else {
              setActiveView(v);
            }
          }}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          isOpenMobile={isMobileMenuOpen}
          setIsOpenMobile={setIsMobileMenuOpen}
          onOpenSellModal={handleSellerAccess}
          ordersCount={ordersCount}
          currentCategory={currentCategory}
          onSelectCategory={setCurrentCategory}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* MAIN VIEW CONTENT AREA */}
        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1">
        
        {/* VIEW 1: BROWSE MARKETPLACE CATALOG */}
        {activeView === 'browse' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            
            {/* Hero Banner (Fiverr Style) */}
            <div className="relative rounded-2xl overflow-hidden bg-black border border-gray-800 p-6 sm:p-12 shadow-2xl">
              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#1dbf73]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 bg-neutral-900/90 text-gray-200 border border-neutral-700 px-3 py-1 rounded-full text-xs font-bold shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#1dbf73]" />
                  <span>Verified Source Code Marketplace</span>
                </div>

                <TypewriterHeadline />

                {/* Hero Search Bar */}
                <div className="relative flex items-center max-w-2xl bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xl focus-within:ring-2 focus-within:ring-[#1dbf73] transition-all">
                  <Search className="w-5 h-5 text-gray-400 absolute left-4" />
                  <input
                    type="text"
                    placeholder="Search Next.js, Python AI, Flutter, SaaS, UI kits..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent pl-12 pr-28 py-3.5 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
                  />
                  <button
                    onClick={() => setSearchQuery(searchQuery)}
                    className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold px-6 rounded-lg text-xs sm:text-sm transition-colors flex items-center gap-1 shadow-md cursor-pointer"
                  >
                    Search
                  </button>
                </div>

                {/* Popular Searches Pills (Fiverr Style) */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
                  <span className="font-bold text-[#1dbf73]">Popular:</span>
                  {['Next.js 15', 'Python', 'Flutter', 'React 19', 'Go', 'Tailwind CSS v4'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTechStack(tag === selectedTechStack ? 'All' : tag)}
                      className={`px-3 py-1 rounded-full border text-xs transition-all cursor-pointer ${
                        selectedTechStack === tag
                          ? 'bg-[#1dbf73] text-white font-bold border-[#1dbf73]'
                          : 'bg-neutral-900 hover:bg-neutral-800 text-gray-200 border-neutral-700'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                {/* Trust Badges Bar */}
                <div className="pt-2 flex flex-wrap gap-5 text-xs font-semibold border-t border-gray-800 text-gray-300">
                  <div className="flex items-center gap-1.5 text-gray-200">
                    <ShieldCheck className="w-4 h-4 text-[#1dbf73]" />
                    <span>Malware Inspected</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#1dbf73]" />
                    <span>Instant Signed Download</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#1dbf73]" />
                    <span>Single-Buyer License</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#1dbf73]" />
                    <span>SHA-256 Checksum Guaranteed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter & Sorting Controls Toolbar */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-colors">
              
              <div className="flex items-center gap-3 flex-wrap">
                {/* Tech Stack Filter Dropdown */}
                <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-800 dark:text-gray-200 focus-within:border-[#1dbf73]">
                  <Filter className="w-3.5 h-3.5 text-[#1dbf73]" />
                  <span className="text-gray-500 dark:text-gray-400 font-medium">Stack:</span>
                  <select
                    value={selectedTechStack}
                    onChange={(e) => setSelectedTechStack(e.target.value)}
                    className="bg-transparent font-bold text-gray-900 dark:text-gray-100 focus:outline-none cursor-pointer"
                  >
                    <option value="All" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">All Stacks</option>
                    <option value="Next.js 15" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Next.js 15</option>
                    <option value="React 19" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">React 19</option>
                    <option value="Python" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Python</option>
                    <option value="Flutter" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Flutter</option>
                    <option value="Go" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Go</option>
                    <option value="Tailwind CSS v4" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Tailwind v4</option>
                  </select>
                </div>

                {/* Price Range Slider */}
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-800 dark:text-gray-200">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#1dbf73]" />
                  <span className="text-gray-500 dark:text-gray-400 font-medium">Max Price:</span>
                  <span className="font-extrabold text-[#1dbf73]">₹{maxPrice}</span>
                  <input
                    type="range"
                    min="500"
                    max="50000"
                    step="500"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-20 accent-[#1dbf73] cursor-pointer"
                  />
                </div>
              </div>

              {/* Sorting Selector */}
              <div className="flex items-center gap-2 self-end md:self-auto">
                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 font-medium">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#1dbf73]" /> Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-[#1dbf73] cursor-pointer"
                >
                  <option value="newest" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Newest Releases</option>
                  <option value="popular" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Most Popular / Sales</option>
                  <option value="rating" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Highest Rated ★</option>
                  <option value="price_asc" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Price: Low to High</option>
                  <option value="price_desc" className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">Price: High to Low</option>
                </select>
              </div>

            </div>

            {/* Active Filters Bar */}
            {(currentCategory !== 'All' || searchQuery.trim() !== '' || selectedTechStack !== 'All' || maxPrice < 50000) && (
              <div className="flex items-center justify-between gap-3 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 rounded-xl px-4 py-2.5 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#1dbf73] dark:text-emerald-400">Active Filters:</span>
                  {currentCategory !== 'All' && (
                    <span className="inline-flex items-center gap-1 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 rounded-md font-semibold">
                      Category: {currentCategory}
                      <button onClick={() => setCurrentCategory('All')} className="text-gray-400 hover:text-red-500 font-bold ml-1 cursor-pointer">×</button>
                    </span>
                  )}
                  {searchQuery.trim() !== '' && (
                    <span className="inline-flex items-center gap-1 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 rounded-md font-semibold">
                      Search: "{searchQuery}"
                      <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-red-500 font-bold ml-1 cursor-pointer">×</button>
                    </span>
                  )}
                  {selectedTechStack !== 'All' && (
                    <span className="inline-flex items-center gap-1 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 rounded-md font-semibold">
                      Stack: {selectedTechStack}
                      <button onClick={() => setSelectedTechStack('All')} className="text-gray-400 hover:text-red-500 font-bold ml-1 cursor-pointer">×</button>
                    </span>
                  )}
                  {maxPrice < 50000 && (
                    <span className="inline-flex items-center gap-1 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 rounded-md font-semibold">
                      Max Price: ₹{maxPrice}
                      <button onClick={() => setMaxPrice(50000)} className="text-gray-400 hover:text-red-500 font-bold ml-1 cursor-pointer">×</button>
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    setCurrentCategory('All');
                    setSearchQuery('');
                    setSelectedTechStack('All');
                    setMaxPrice(50000);
                  }}
                  className="text-[#1dbf73] hover:text-[#19a463] font-extrabold hover:underline cursor-pointer shrink-0"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* PRODUCT GRID */}
            {loadingProducts ? (
              <div className="py-16 text-center text-gray-500 space-y-2">
                <div className="w-8 h-8 border-2 border-[#1dbf73] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-semibold text-[#1dbf73]">Loading verified marketplace listings...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center text-gray-500 dark:text-gray-400 space-y-3 shadow-xs">
                <FileCode className="w-12 h-12 text-[#1dbf73] mx-auto" />
                <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">No Marketplace Listings Found</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                  No products matched {currentCategory !== 'All' ? `category "${currentCategory}"` : 'your current filter setup'}.
                </p>
                <button
                  onClick={() => {
                    setCurrentCategory('All');
                    setSearchQuery('');
                    setSelectedTechStack('All');
                    setMaxPrice(50000);
                  }}
                  className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer transition-all shadow-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={handleSelectProduct}
                    onBuyNowDirect={handleBuyNowDirect}
                  />
                ))}
              </div>
            )}

          </div>
        )}

        {/* VIEW 2: BUYER ORDERS & RE-DOWNLOAD HUB */}
        {activeView === 'orders' && (
          <BuyerOrdersHub
            onSelectOrderToDownload={(order) => setActiveOrderDownload(order)}
          />
        )}

        {/* VIEW 3: SELLER DASHBOARD & PAYOUTS */}
        {activeView === 'seller' && (
          <SellerDashboard
            onProductCreated={(newProd) => {
              fetchProducts();
            }}
            currentUser={currentUser}
            onOpenAuthModal={handleOpenAuthModal}
          />
        )}

        {/* VIEW 4: SAFETY & DISPUTE AUDIT QUEUE */}
        {activeView === 'audit' && (
          <SafetyAuditQueue products={products} />
        )}

        {/* VIEW 5: HELP & FAQ HUB */}
        {activeView === 'faq' && (
          <FaqHub />
        )}

        {/* VIEW 6: DEDICATED PLATFORM FEATURES PAGE */}
        {activeView === 'features' && (
          <PlatformFeaturesHub 
            initialTab={featureTab}
            onNavigateToBrowse={() => setActiveView('browse')}
          />
        )}

      </main>

      {/* MODALS */}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'seller') {
            setActiveView('seller');
          }
        }}
        initialMode={authModalMode}
        initialRole={authModalRole}
        noticeMessage={authNotice}
      />

      {/* 1. Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          reviews={productReviews}
          qa={productQA}
          onClose={() => setSelectedProduct(null)}
          onBuyNow={handleBuyNowFromModal}
          onAskQuestion={handleAskQuestion}
          onAddReview={handleAddReview}
        />
      )}

      {/* 2. Payment Modal */}
      {checkoutProduct && selectedLicense && (
        <PaymentModal
          product={checkoutProduct}
          license={selectedLicense}
          onClose={() => {
            setCheckoutProduct(null);
            setSelectedLicense(null);
          }}
          onSuccessOrder={handlePaymentSuccess}
        />
      )}

      {/* 3. Secure Download Delivery Modal */}
      {activeOrderDownload && (
        <SecureDownloadModal
          order={activeOrderDownload}
          onClose={() => setActiveOrderDownload(null)}
        />
      )}

      {/* FOOTER */}
      <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-xs py-8 mt-12 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-lg tracking-tight text-[#404145] dark:text-gray-100">
              Weblio<span className="text-[#1dbf73] font-black text-xl">.</span>
            </span>
            <span className="text-gray-400">— Verified Source Code Marketplace</span>
          </div>

          {/* Interactive Footer Feature Links */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-gray-500 dark:text-gray-400 text-[11px] font-medium">
            <button
              onClick={() => {
                setFeatureTab('malware');
                setActiveView('features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#1dbf73] hover:underline font-bold transition-all cursor-pointer flex items-center gap-1 hover:text-[#19a463]"
              title="Learn about AST code malware scanning"
            >
              ✓ Security Malware Scanning
            </button>
            
            <span className="text-gray-300 dark:text-gray-700">•</span>
            
            <button
              onClick={() => {
                setFeatureTab('licensing');
                setActiveView('features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-gray-700 dark:text-gray-300 hover:text-[#1dbf73] hover:underline font-bold transition-all cursor-pointer flex items-center gap-1"
              title="Learn about single-buyer license terms"
            >
              ✓ Single-Buyer License Terms
            </button>
            
            <span className="text-gray-300 dark:text-gray-700">•</span>
            
            <button
              onClick={() => {
                setFeatureTab('commission');
                setActiveView('features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#1dbf73] hover:underline font-bold transition-all cursor-pointer flex items-center gap-1 hover:text-[#19a463]"
              title="Learn about 15% platform commission structure"
            >
              ✓ 15% Platform Commission
            </button>
          </div>
        </div>
      </footer>

        </div>
      </div>

    </div>
  );
}
