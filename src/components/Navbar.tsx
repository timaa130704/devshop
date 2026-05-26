import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-surface-1/90 backdrop-blur-xl border-b border-outline-variant shadow-lg shadow-black/30'
          : 'bg-surface-0/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-lg">⚡</span>
          </div>
          <span className="text-lg font-bold tracking-tight hidden sm:block">
            DEV<span className="text-primary">SHOP</span>
          </span>
        </a>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          {['Каталог', 'Как это работает', 'Контакты'].map((label) => (
            <a
              key={label}
              href={`#${label === 'Каталог' ? 'catalog' : label === 'Как это работает' ? 'how' : 'contact'}`}
              className="px-4 py-2 rounded-full text-sm font-medium text-on-surface-dim hover:text-on-surface hover:bg-surface-3/50 transition-all"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Cart button */}
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-outline-variant hover:border-primary/30 hover:bg-surface-3 transition-all"
        >
          <svg className="w-5 h-5 text-on-surface-dim" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span className="text-sm font-medium hidden sm:block">Корзина</span>
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-surface-0 text-xs font-bold flex items-center justify-center animate-bounce">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
