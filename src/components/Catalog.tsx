import { useState } from 'react';
import { products, categories } from '../store';
import ProductCard from './ProductCard';

export default function Catalog() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? products : products.filter((p) => p.category === active);

  return (
    <section id="catalog" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              Каталог <span className="text-primary">услуг</span>
            </h2>
            <p className="text-on-surface-dim mt-1">{filtered.length} товаров</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat.value
                  ? 'bg-primary text-surface-0 shadow-lg shadow-primary/20'
                  : 'bg-surface-2 text-on-surface-dim hover:bg-surface-3 hover:text-on-surface border border-outline-variant'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
