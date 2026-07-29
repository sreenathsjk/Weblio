import React, { useState } from 'react';
import { 
  Code2, Search, ShieldCheck, Menu, PlusCircle, User as UserIcon, LogOut, ChevronDown, ShoppingBag, Store, Sparkles
} from 'lucide-react';
import { Category, User, UserRole } from '../types';

interface NavbarProps {
  currentCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeView: 'browse' | 'orders' | 'seller' | 'audit' | 'faq';
  setActiveView: (view: 'browse' | 'orders' | 'seller' | 'audit' | 'faq') => void;
  onOpenSellModal: () => void;
  ordersCount: number;
  onToggleSidebar?: () => void;
  currentUser: User | null;
  onOpenAuthModal: (mode?: 'login' | 'signup', role?: UserRole, notice?: string) => void;
  onLogout: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

const CATEGORIES: { label: string; value: Category | 'All' }[] = [
  { label: 'All Products', value: 'All' },
  { label: 'Full Websites', value: 'Full Websites' },
  { label: 'Web Apps', value: 'Web Apps' },
  { label: 'Mobile Apps', value: 'Mobile Apps' },
  { label: 'Templates & UI Kits', value: 'Templates & UI Kits' },
  { label: 'Scripts & Tools', value: 'Scripts & Tools' },
  { label: 'Source Code', value: 'Source Code' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activeView,
  setActiveView,
  onOpenSellModal,
  ordersCount,
  onToggleSidebar,
  currentUser,
  onOpenAuthModal,
  onLogout,
  theme = 'dark',
  onToggleTheme,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleSellerClick = () => {
    if (!currentUser) {
      onOpenAuthModal('signup', 'seller', 'Every seller must first sign up or log in before listing products.');
    } else if (currentUser.role !== 'seller') {
      onOpenAuthModal('signup', 'seller', 'Your account is currently set to Buyer. Please switch or register as a Seller to list code.');
    } else {
      setActiveView('seller');
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 shadow-xs w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-6">
          
          {/* Menu Toggle + Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onToggleSidebar}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="Toggle Navigation Menu"
            >
              <Menu className="w-4 h-4 text-gray-700" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <div 
              className="flex items-center cursor-pointer select-none" 
              onClick={() => setActiveView('browse')}
            >
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#404145] font-sans">
                Weblio<span className="text-[#1dbf73] text-3xl font-black leading-none">.</span>
              </span>
              <span className="hidden md:inline-block ml-2 text-[10px] uppercase font-extrabold tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-[#1dbf73] border border-emerald-200">
                PRO MARKET
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative hidden md:block">
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-[#1dbf73] focus-within:ring-1 focus-within:ring-[#1dbf73] transition-all bg-white shadow-sm">
              <div className="pl-3.5 pr-2 text-gray-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="What code or script are you looking for today?"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeView !== 'browse') setActiveView('browse');
                }}
                className="w-full py-2.5 text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="mr-2 text-xs text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full w-4 h-4 flex items-center justify-center shrink-0"
                >
                  ×
                </button>
              )}
              <button 
                onClick={() => activeView !== 'browse' && setActiveView('browse')}
                className="bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors shrink-0 flex items-center gap-1"
              >
                Search
              </button>
            </div>
          </div>

          {/* Right Nav Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 text-xs font-semibold text-gray-600">
            <button
              onClick={() => setActiveView('browse')}
              className={`hidden lg:block hover:text-[#1dbf73] transition-colors ${activeView === 'browse' ? 'text-[#1dbf73] font-bold' : ''}`}
            >
              Explore
            </button>

            <button
              onClick={() => setActiveView('faq')}
              className={`hidden sm:block hover:text-[#1dbf73] transition-colors ${activeView === 'faq' ? 'text-[#1dbf73] font-bold' : ''}`}
            >
              Help & FAQ
            </button>

            <button
              onClick={handleSellerClick}
              className={`hidden sm:block hover:text-[#1dbf73] transition-colors ${activeView === 'seller' ? 'text-[#1dbf73] font-bold' : ''}`}
            >
              Seller Studio
            </button>

            <button
              onClick={handleSellerClick}
              className="border border-[#1dbf73] text-[#1dbf73] hover:bg-[#1dbf73] hover:text-white font-bold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>List Product</span>
            </button>

            {/* User Auth Section */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(prev => !prev)}
                  className="flex items-center gap-2 bg-gray-50 border border-gray-200 hover:border-gray-300 p-1.5 rounded-full pr-3 transition-all cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#1dbf73]"
                  />
                  <div className="hidden md:block text-left">
                    <div className="text-[11px] font-extrabold text-gray-900 leading-tight max-w-[100px] truncate">
                      {currentUser.name}
                    </div>
                    <div className="text-[9px] text-[#1dbf73] font-bold flex items-center gap-0.5">
                      {currentUser.role === 'seller' ? '★ Verified Seller' : 'Buyer'}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-2 animate-in fade-in zoom-in-95 duration-100"
                    onMouseLeave={() => setIsProfileMenuOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-900">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{currentUser.email}</p>
                      <span className="mt-1 inline-block text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-[#1dbf73] border border-emerald-200 uppercase">
                        {currentUser.role} Account
                      </span>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          handleSellerClick();
                        }}
                        className="w-full px-4 py-2 text-left text-xs text-gray-700 hover:bg-emerald-50 hover:text-[#1dbf73] flex items-center gap-2 font-medium"
                      >
                        <Store className="w-3.5 h-3.5 text-[#1dbf73]" />
                        <span>Seller Studio & Listings</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          setActiveView('orders');
                        }}
                        className="w-full px-4 py-2 text-left text-xs text-gray-700 hover:bg-emerald-50 hover:text-[#1dbf73] flex items-center gap-2 font-medium"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#1dbf73]" />
                        <span>My Purchases ({ordersCount})</span>
                      </button>
                    </div>

                    <div className="border-t border-gray-100 pt-1">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full px-4 py-2 text-left text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-bold"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}

          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="pb-3 md:hidden">
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
            <div className="pl-3 pr-2 text-gray-400">
              <Search className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              placeholder="Find Next.js, Flutter, Python code..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeView !== 'browse') setActiveView('browse');
              }}
              className="w-full py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-[#1dbf73] text-white text-xs font-bold px-3 py-2">
              Go
            </button>
          </div>
        </div>

        {/* Fiverr Category Navigation Subbar */}
        {activeView === 'browse' && (
          <div className="flex items-center gap-6 overflow-x-auto pb-2 pt-1 scrollbar-none border-t border-gray-100 max-w-full text-xs font-medium text-gray-600">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => onSelectCategory(cat.value)}
                className={`whitespace-nowrap py-1.5 transition-all shrink-0 border-b-2 ${
                  currentCategory === cat.value
                    ? 'text-[#1dbf73] border-[#1dbf73] font-bold'
                    : 'border-transparent text-gray-600 hover:text-[#1dbf73] hover:border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};


