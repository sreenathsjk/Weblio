import React, { useState } from 'react';
import { Product } from '../types';
import { ShieldCheck, Star, ArrowRight, ExternalLink, Heart, CheckCircle2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onBuyNowDirect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onBuyNowDirect,
}) => {
  const [isFavorited, setIsFavorited] = useState(false);

  // Derive seller badge
  const isPro = product.rating >= 4.8;
  const sellerBadge = isPro ? 'Pro Seller' : 'Level 2 Seller';

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      
      {/* Seller Header Row (Fiverr style) */}
      <div className="px-3.5 py-2.5 bg-white border-b border-gray-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-full bg-emerald-100 text-[#1dbf73] font-black text-xs flex items-center justify-center border border-emerald-200 uppercase shrink-0">
            {product.sellerId.replace('dev-', '')[0]}
          </div>
          <div className="truncate leading-tight">
            <span className="text-xs font-bold text-gray-800 hover:text-[#1dbf73] transition-colors cursor-pointer block truncate">
              {product.sellerName.split(' ')[0] || product.sellerId}
            </span>
            <span className="text-[10px] text-gray-400 block truncate">
              {sellerBadge}
            </span>
          </div>
        </div>
        {isPro && (
          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-50 text-[#1dbf73] border border-emerald-200 uppercase tracking-wider shrink-0">
            PRO
          </span>
        )}
      </div>

      {/* Preview Image & Badges */}
      <div 
        className="relative h-44 bg-gray-100 overflow-hidden cursor-pointer"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.previewImages[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Floating Category & Heart Favorite */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span className="bg-gray-900/80 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-sm">
            {product.category}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorited(!isFavorited);
            }}
            className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-500 hover:text-rose-500 transition-colors shadow-sm"
            title="Save Gig"
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Live Demo Link */}
        {product.liveDemoUrl && (
          <a
            href={product.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 right-2.5 bg-white/95 dark:bg-gray-900/95 hover:bg-[#1dbf73] dark:hover:bg-[#1dbf73] text-gray-700 dark:text-gray-200 hover:text-white dark:hover:text-white px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-800 transition-colors shadow-md text-[10px] font-bold flex items-center gap-1 group/demo"
            title="Open Live Demo Website"
          >
            <ExternalLink className="w-3 h-3 text-[#1dbf73] group-hover/demo:text-white transition-colors" />
            <span>Live Demo</span>
          </a>
        )}

        {/* Security Badge */}
        <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-md text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1 shadow-sm">
          <CheckCircle2 className="w-3 h-3 text-[#1dbf73]" />
          <span>Verified Code</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-white">
        <div>
          {/* Title - Fiverr Gig format */}
          <h3 
            onClick={() => onSelectProduct(product)}
            className="font-medium text-sm text-gray-800 group-hover:text-[#1dbf73] cursor-pointer line-clamp-2 transition-colors leading-snug"
          >
            {product.title}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1 mt-2.5">
            {product.techStack.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded border border-gray-200"
              >
                {tech}
              </span>
            ))}
            {product.techStack.length > 3 && (
              <span className="text-gray-400 text-[10px] font-medium self-center">
                +{product.techStack.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Rating Row */}
        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-1 text-amber-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
          </div>
          <span className="text-gray-400 text-[11px]">({product.salesCount})</span>
        </div>

        {/* Footer: Starting Price & Actions */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase block tracking-wider">STARTING AT</span>
            <span className="text-base font-extrabold text-gray-900">₹{product.price}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSelectProduct(product)}
              className="text-xs text-gray-600 hover:text-gray-900 px-2.5 py-1.5 rounded bg-gray-100 hover:bg-gray-200 border border-gray-200 transition-all font-semibold"
            >
              Inspect
            </button>
            <button
              onClick={() => onBuyNowDirect(product)}
              className="text-xs font-bold text-white bg-[#1dbf73] hover:bg-[#19a463] px-3.5 py-1.5 rounded transition-all shadow-sm flex items-center gap-1"
            >
              Order
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

