import { useState } from 'react';
import type { Product } from '../store';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const formatPrice = (n: number) =>
    n.toLocaleString('ru-RU') + ' ₽';

  return (
    <div className="group relative bg-surface-2/60 border border-outline-variant rounded-2xl p-5 flex flex-col hover:border-primary/25 hover:bg-surface-2 transition-all duration-300 hover:-translate-y-1">
      {/* Popular badge */}
      {product.popular && (
        <div className="absolute -top-2.5 right-4 px-3 py-0.5 rounded-full bg-secondary text-surface-0 text-[11px] font-bold uppercase tracking-wider">
          Хит
        </div>
      )}

      {/* Icon */}
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {product.icon}
      </div>

      {/* Title */}
      <h3 className="text-base font-bold mb-1.5 group-hover:text-primary transition-colors leading-tight">
        {product.title}
      </h3>

      {/* Description */}
      <p className="text-on-surface-dim text-sm leading-relaxed mb-4 flex-1">
        {product.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {product.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md bg-surface-3/80 text-[11px] font-medium text-on-surface-variant"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Price + Button */}
      <div className="flex items-end justify-between gap-3 mt-auto">
        <div>
          {product.oldPrice && (
            <span className="text-xs text-on-surface-dim line-through mr-1.5">
              {formatPrice(product.oldPrice)}
            </span>
          )}
          <div className="text-xl font-black text-primary leading-none">
            {formatPrice(product.price)}
          </div>
        </div>
        <button
          onClick={handleAdd}
          className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
            added
              ? 'bg-secondary/20 text-secondary'
              : 'bg-primary text-surface-0 hover:bg-primary-light hover:shadow-md hover:shadow-primary/20'
          }`}
        >
          {added ? (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Готово
            </>
          ) : (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              В корзину
            </>
          )}
        </button>
      </div>
    </div>
  );
}
