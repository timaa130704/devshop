import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, updateQuantity, totalPrice, isOpen, setIsOpen, clearCart } = useCart();

  const formatPrice = (n: number) => n.toLocaleString('ru-RU') + ' ₽';

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-surface-1 border-l border-outline-variant z-50 flex flex-col shadow-2xl shadow-black/40">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            <h2 className="text-lg font-bold">Корзина</h2>
            <span className="px-2 py-0.5 rounded-full bg-surface-3 text-xs font-medium text-on-surface-dim">
              {items.length}
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-xl bg-surface-3 flex items-center justify-center hover:bg-surface-4 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-5xl mb-4">🛒</div>
              <p className="text-on-surface-dim font-medium">Корзина пуста</p>
              <p className="text-on-surface-dim text-sm mt-1">Добавьте товары из каталога</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 rounded-2xl bg-surface-2/60 border border-outline-variant"
              >
                {/* Icon */}
                <div className="text-3xl shrink-0">{item.product.icon}</div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{item.product.title}</h4>
                  <p className="text-primary font-bold text-sm mt-0.5">
                    {formatPrice(item.product.price)}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-surface-3 flex items-center justify-center hover:bg-surface-4 transition-colors text-sm font-bold"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-surface-3 flex items-center justify-center hover:bg-surface-4 transition-colors text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal + remove */}
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-error/10 hover:text-error transition-colors text-on-surface-dim"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                  </button>
                  <span className="text-sm font-bold text-on-surface-variant">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-outline-variant px-6 py-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-on-surface-dim font-medium">Итого:</span>
              <span className="text-2xl font-black text-primary">{formatPrice(totalPrice)}</span>
            </div>
            <a
              href="#checkout"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3.5 rounded-2xl bg-primary text-surface-0 font-bold hover:bg-primary-light hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              Оформить заказ
            </a>
            <button
              onClick={clearCart}
              className="block w-full text-center py-2.5 rounded-2xl text-on-surface-dim text-sm hover:text-error transition-colors"
            >
              Очистить корзину
            </button>
          </div>
        )}
      </div>
    </>
  );
}
