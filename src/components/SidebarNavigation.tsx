import React from 'react';
import { 
  Compass, 
  LayoutDashboard, 
  ShoppingBag, 
  ShieldAlert, 
  PlusCircle, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Code2, 
  ShieldCheck, 
  Sparkles,
  Layers,
  HelpCircle,
  Sun,
  Moon
} from 'lucide-react';
import { Category } from '../types';

interface SidebarNavigationProps {
  activeView: 'browse' | 'orders' | 'seller' | 'audit' | 'faq' | 'features';
  setActiveView: (view: 'browse' | 'orders' | 'seller' | 'audit' | 'faq' | 'features') => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
  onOpenSellModal: () => void;
  ordersCount: number;
  currentCategory: string;
  onSelectCategory: (cat: string) => void;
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

export const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  activeView,
  setActiveView,
  isCollapsed,
  setIsCollapsed,
  isOpenMobile,
  setIsOpenMobile,
  onOpenSellModal,
  ordersCount,
  currentCategory,
  onSelectCategory,
  theme = 'dark',
  onToggleTheme,
}) => {
  const handleNavigate = (view: 'browse' | 'orders' | 'seller' | 'audit' | 'faq' | 'features') => {
    setActiveView(view);
    setIsOpenMobile(false);
  };

  const handleOpenSell = () => {
    onOpenSellModal();
    setIsOpenMobile(false);
  };

  const navItems = [
    {
      id: 'browse' as const,
      label: 'Browse Catalog',
      subtitle: 'Software Marketplace',
      icon: Compass,
      badge: null,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-600/15 text-indigo-200 border-indigo-500/40 font-semibold',
    },
    {
      id: 'seller' as const,
      label: 'Seller Dashboard',
      subtitle: 'Listings & Payouts',
      icon: LayoutDashboard,
      badge: null,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-600/15 text-indigo-200 border-indigo-500/40 font-semibold',
    },
    {
      id: 'orders' as const,
      label: 'Buyer Orders',
      subtitle: 'Downloads & Licenses',
      icon: ShoppingBag,
      badge: ordersCount > 0 ? ordersCount : null,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-600/15 text-indigo-200 border-indigo-500/40 font-semibold',
    },
    {
      id: 'features' as const,
      label: 'Platform Standards',
      subtitle: 'Security, Terms & Fees',
      icon: ShieldCheck,
      badge: null,
      color: 'text-[#1dbf73]',
      activeBg: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40 font-semibold',
    },
    {
      id: 'audit' as const,
      label: 'Audit Queue',
      subtitle: 'Security Scans',
      icon: ShieldAlert,
      badge: null,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40 font-semibold',
    },
    {
      id: 'faq' as const,
      label: 'Help & FAQ',
      subtitle: 'Trust & Licensing Guide',
      icon: HelpCircle,
      badge: null,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40 font-semibold',
    },
  ];

  return (
    <>
      {/* ------------------------------------------------------------- */}
      {/* DESKTOP COLLAPSIBLE SIDEBAR                                  */}
      {/* ------------------------------------------------------------- */}
      <aside 
        className={`hidden md:flex flex-col bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 sticky top-16 h-[calc(100vh-4rem)] z-10 shrink-0 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* Sidebar Header & Collapse Toggle */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2 overflow-hidden cursor-pointer" onClick={() => handleNavigate('browse')}>
              <span className="font-extrabold text-lg tracking-tight text-[#404145]">
                Weblio<span className="text-[#1dbf73] font-black text-xl">.</span>
              </span>
            </div>
          )}

          {isCollapsed && (
            <div className="mx-auto cursor-pointer" onClick={() => handleNavigate('browse')}>
              <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center text-[#1dbf73]">
                <Code2 className="w-4 h-4" />
              </div>
            </div>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors ${
              isCollapsed ? 'hidden' : 'block'
            }`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Expand button when collapsed */}
        {isCollapsed && (
          <div className="pt-2 px-2 flex justify-center">
            <button
              onClick={() => setIsCollapsed(false)}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              title="Expand sidebar"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* List Product CTA */}
        <div className="p-3">
          <button
            onClick={handleOpenSell}
            title="List New Product"
            className={`w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold rounded-lg transition-all shadow-sm flex items-center ${
              isCollapsed ? 'p-2.5 justify-center' : 'p-2.5 justify-between px-3'
            }`}
          >
            <div className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-white shrink-0" />
              {!isCollapsed && <span className="text-xs font-bold">Become a Seller</span>}
            </div>
            {!isCollapsed && (
              <span className="text-[9px] uppercase font-bold bg-black/10 px-1.5 py-0.5 rounded text-white">
                Pro
              </span>
            )}
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 px-2.5 py-2 space-y-1 overflow-y-auto">
          {!isCollapsed && (
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 mb-2">
              Navigation
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full rounded-lg transition-all flex items-center border text-xs font-medium ${
                  isCollapsed ? 'p-2.5 justify-center' : 'p-2.5 justify-between'
                } ${
                  isActive
                    ? 'bg-emerald-50 text-[#1dbf73] border-emerald-200 font-bold shadow-xs'
                    : 'bg-transparent text-gray-600 border-transparent hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#1dbf73]' : 'text-gray-400'}`} />
                  {!isCollapsed && (
                    <div className="text-left truncate">
                      <div className="truncate">{item.label}</div>
                      <div className="text-[10px] text-gray-400 font-normal truncate">{item.subtitle}</div>
                    </div>
                  )}
                </div>

                {item.badge !== null && (
                  <span className={`bg-[#1dbf73] text-white font-bold rounded-full text-[10px] shrink-0 ${
                    isCollapsed ? 'absolute -top-1 -right-1 px-1.5 py-0.2' : 'px-2 py-0.5'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Desktop Categories (when expanded) */}
          {!isCollapsed && (
            <div className="pt-4 mt-4 border-t border-gray-100 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#1dbf73]" />
                <span>Categories</span>
              </div>
              <div className="space-y-0.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      onSelectCategory(cat.value);
                      if (activeView !== 'browse') setActiveView('browse');
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      currentCategory === cat.value
                        ? 'bg-emerald-50 text-[#1dbf73] font-bold border border-emerald-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    {currentCategory === cat.value && (
                      <Sparkles className="w-3 h-3 text-[#1dbf73] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* Desktop Theme Switcher */}
          {onToggleTheme && !isCollapsed && (
            <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 mb-1.5 flex items-center justify-between">
                <span>Theme</span>
                <span className="text-[9px] capitalize text-[#1dbf73] font-extrabold">{theme}</span>
              </div>
              <button
                onClick={onToggleTheme}
                className="w-full p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-800 hover:border-[#1dbf73] dark:hover:border-[#1dbf73] transition-all cursor-pointer shadow-2xs"
              >
                <div className="flex items-center gap-2">
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <Moon className="w-4 h-4 text-indigo-600 shrink-0" />
                  )}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </div>
                <div className={`w-7 h-4 rounded-full p-0.5 transition-colors ${theme === 'dark' ? 'bg-[#1dbf73]' : 'bg-gray-300 dark:bg-gray-700'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-3' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>
          )}

          {/* Collapsed Mode Theme Switcher */}
          {onToggleTheme && isCollapsed && (
            <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-800 flex justify-center">
              <button
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="p-2 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:text-[#1dbf73] transition-all cursor-pointer shadow-2xs"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Footer */}
        {!isCollapsed && (
          <div className="p-3 border-t border-gray-200 dark:border-gray-800 text-xs bg-gray-50 dark:bg-gray-900/50">
            <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 flex items-center gap-2 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#1dbf73] shrink-0" />
              <div className="text-[10px] leading-tight text-gray-500 dark:text-gray-400">
                <span className="text-gray-800 dark:text-gray-200 font-bold block">100% Verified Code</span>
                <span>Automated Security Scanned</span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* ------------------------------------------------------------- */}
      {/* MOBILE OVERLAY DRAWER                                        */}
      {/* ------------------------------------------------------------- */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsOpenMobile(false)}
          />

          {/* Slide Drawer */}
          <div className="relative w-full max-w-xs bg-white border-r border-gray-200 h-full shadow-2xl p-5 flex flex-col justify-between overflow-y-auto z-10 text-gray-900">
            <div className="space-y-5">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#1dbf73]">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-gray-900 tracking-tight">Weblio<span className="text-[#1dbf73]">.</span></h3>
                    <p className="text-[10px] text-gray-500">Navigation Menu</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpenMobile(false)}
                  className="p-1.5 text-gray-500 hover:text-gray-900 bg-gray-100 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* List Product CTA */}
              <button
                onClick={handleOpenSell}
                className="w-full bg-[#1dbf73] hover:bg-[#19a463] text-white font-bold p-2.5 rounded-xl text-xs shadow-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-white" />
                  <span>List New Product</span>
                </div>
                <span className="text-[9px] uppercase font-bold bg-black/10 px-1.5 py-0.5 rounded text-white">
                  Seller
                </span>
              </button>

              {/* Navigation Items */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1">
                  Main Views
                </div>

                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between border transition-all ${
                        isActive
                          ? 'bg-emerald-50 text-[#1dbf73] border-emerald-200 shadow-xs'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-[#1dbf73]' : 'text-gray-400'}`} />
                        <span>{item.label}</span>
                      </div>

                      {item.badge !== null && (
                        <span className="bg-[#1dbf73] text-white font-bold px-2 py-0.5 rounded-full text-[10px]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Theme Switcher */}
              {onToggleTheme && (
                <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1 mb-1.5 flex items-center justify-between">
                    <span>Appearance</span>
                    <span className="text-[9px] capitalize text-[#1dbf73] font-extrabold">{theme} mode</span>
                  </div>
                  <button
                    onClick={() => {
                      onToggleTheme();
                    }}
                    className="w-full p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-800 hover:border-[#1dbf73] transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center gap-2">
                      {theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Moon className="w-4 h-4 text-indigo-600" />
                      )}
                      <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                    </div>
                    <div className={`w-7 h-4 rounded-full p-0.5 transition-colors ${theme === 'dark' ? 'bg-[#1dbf73]' : 'bg-gray-300 dark:bg-gray-700'}`}>
                      <div className={`w-3 h-3 rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-3' : 'translate-x-0'}`} />
                    </div>
                  </button>
                </div>
              )}

              {/* Categories Section */}
              <div className="space-y-1.5 pt-3 border-t border-gray-200">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1">
                  Categories
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => {
                        onSelectCategory(cat.value);
                        if (activeView !== 'browse') setActiveView('browse');
                        setIsOpenMobile(false);
                      }}
                      className={`text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        currentCategory === cat.value
                          ? 'bg-emerald-50 text-[#1dbf73] font-bold border border-emerald-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {currentCategory === cat.value && (
                        <Sparkles className="w-3 h-3 text-[#1dbf73]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Trust Badge */}
            <div className="pt-4 border-t border-gray-200 text-xs">
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1dbf73] shrink-0" />
                <div className="text-[10px] text-gray-500 leading-tight">
                  <span className="text-gray-800 font-bold block">Safety Verification</span>
                  <span>SHA256 Signed Releases</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
