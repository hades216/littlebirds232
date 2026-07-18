import React from 'react';
import { Heart, Star, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  key?: string;
}

export default function ProductCard({ product, onProductClick }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = React.useState(false);

  return (
    <div className="group relative flex flex-col justify-between bg-white border border-[#F5E1DF] hover:border-[#E08B81]/40 transition-all duration-500 shadow-sm hover:shadow-lg rounded-[32px] h-full overflow-hidden transform translate-z-0">
      <div>
        {/* Product Image Area with badge and action overlays */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFF0EE] group-hover:cursor-pointer" onClick={() => onProductClick(product)}>
          {/* Main Product Image with Zoom effect */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />

          {/* Luxury Tags & Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
            {product.isBestSeller && (
              <span className="bg-[#E08B81] text-white text-[9px] font-sans tracking-[0.18em] uppercase px-3 py-1 font-medium rounded-full">
                Best Seller
              </span>
            )}
            {product.isNew && (
              <span className="bg-[#F1A499] text-white text-[9px] font-sans tracking-[0.18em] uppercase px-3 py-1 font-medium rounded-full">
                New Arrival
              </span>
            )}
          </div>

          {/* Quick-add/Quick-view overlay trigger */}
          <div className="absolute inset-0 bg-[#38201E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onProductClick(product);
              }}
              className="bg-[#FFF8F7] text-[#422F2E] hover:bg-[#E08B81] hover:text-white transition-colors duration-300 p-3 rounded-full shadow-lg hover-trigger"
              aria-label="Quick View Product"
            >
              <Eye className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Floating Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md hover:bg-white rounded-full text-[#8C716F] hover:text-[#F1A499] transition-colors duration-300 shadow-md hover-trigger z-20"
            aria-label="Add to Wishlist"
          >
            <Heart
              className={`w-4 h-4 stroke-[1.5] ${
                isFavorite ? 'fill-[#F1A499] stroke-[#F1A499]' : ''
              }`}
            />
          </button>
        </div>

        {/* Product Information */}
        <div className="p-5 flex flex-col flex-grow">
          {/* Category indicator */}
          <span className="text-[9px] font-sans tracking-[0.2em] uppercase text-[#E08B81] mb-1.5 font-semibold">
            {product.category === 'casual-wear' && 'Casual Wear'}
            {product.category === 'festive' && 'Festive'}
            {product.category === 'wedding' && 'Wedding'}
            {product.subcategory && ` • ${
              product.subcategory === 'summer-collection' ? 'Summer Collection' :
              product.subcategory === 'winter-collection' ? 'Winter Collection' :
              product.subcategory === 'formal' ? 'Formal' :
              product.subcategory === 'semi-formal' ? 'Semi Formal' :
              product.subcategory === 'partywear' ? 'Partywear' :
              product.subcategory === 'bridal-groom' ? 'Bridal & Groom' :
              product.subcategory === 'royal-heritage' ? 'Royal Heritage' :
              product.subcategory === 'shehnai-festive' ? 'Shehnai Festive' :
              product.subcategory
            }`}
          </span>

          {/* Product Name */}
          <h3
            onClick={() => onProductClick(product)}
            className="font-serif text-lg text-[#422F2E] hover:text-[#E08B81] transition-colors duration-300 leading-snug tracking-wide cursor-pointer mb-1.5 font-normal"
          >
            {product.name}
          </h3>

          {/* Product Price */}
          <div className="flex items-center space-x-2 mb-2 font-sans">
            <span className="text-[#38201E] font-medium text-sm">
              {product.sizePrices && Object.values(product.sizePrices).filter(p => p > 0).length > 0 ? (
                `Rs. ${Math.min(...Object.values(product.sizePrices).filter(p => p > 0)).toLocaleString()} - Rs. ${Math.max(...Object.values(product.sizePrices).filter(p => p > 0)).toLocaleString()}`
              ) : (
                `Rs. ${product.price.toLocaleString()}`
              )}
            </span>
            {product.originalPrice && (!product.sizePrices || Object.values(product.sizePrices).filter(p => p > 0).length === 0) && (
              <span className="text-xs text-[#8C716F]/65 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Rating Summary */}
          <div className="flex items-center space-x-1.5 mb-3">
            <div className="flex text-[#F1A499]">
              {[...Array(5)].map((_, i) => (
                <Star
                   key={i}
                   className={`w-3 h-3 ${
                     i < Math.floor(product.rating)
                       ? 'fill-[#F1A499] stroke-[#F1A499]'
                       : 'stroke-[#F1A499]'
                   }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-sans text-[#8C716F] tracking-wide">
              ({product.reviewCount})
            </span>
          </div>

          {/* Concise descriptive text snippet */}
          <p className="text-xs text-[#6B514F] font-sans line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>
      </div>

      {/* Action Drawer */}
      <div className="p-5 pt-0 mt-auto border-t border-[#F5E1DF]/40">
        <div className="flex items-center justify-center pt-4">
          <button
            onClick={() => onProductClick(product)}
            className="text-xs font-sans tracking-widest uppercase text-[#E08B81] hover:text-[#38201E] transition-colors duration-300 font-semibold hover-trigger w-full text-center"
          >
            Shop Details
          </button>
        </div>
      </div>
    </div>
  );
}
