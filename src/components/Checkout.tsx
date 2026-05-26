import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', contact: '', message: '' });

  const formatPrice = (n: number) => n.toLocaleString('ru-RU') + ' ₽';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
    setForm({ name: '', contact: '', message: '' });
  };

  if (items.length === 0 && !submitted) return null;

  return (
    <section id="checkout" className="py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {submitted ? (
          <div className="text-center py-16 bg-surface-2/50 border border-outline-variant rounded-3xl p-10">
            <div className="text-6xl mb-5">✅</div>
            <h2 className="text-2xl font-black mb-2">Заказ оформлен!</h2>
            <p className="text-on-surface-dim">Свяжусь с вами в ближайшее время для обсуждения деталей.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 px-6 py-3 rounded-2xl bg-surface-3 font-semibold hover:bg-surface-4 transition-colors"
            >
              Вернуться в каталог
            </button>
          </div>
        ) : (
          <div className="bg-surface-2/50 border border-outline-variant rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-black mb-6">
              Оформление <span className="text-primary">заказа</span>
            </h2>

            {/* Order summary */}
            <div className="space-y-3 mb-6 pb-6 border-b border-outline-variant">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl shrink-0">{item.product.icon}</span>
                    <span className="text-sm font-medium truncate">{item.product.title}</span>
                    {item.quantity > 1 && (
                      <span className="text-xs text-on-surface-dim">×{item.quantity}</span>
                    )}
                  </div>
                  <span className="text-sm font-bold text-on-surface-variant shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-3">
                <span className="font-bold">Итого:</span>
                <span className="text-xl font-black text-primary">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-dim mb-1.5">Имя</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Как вас зовут?"
                  className="w-full px-4 py-3 rounded-xl bg-surface-3/50 border border-outline-variant text-on-surface placeholder:text-on-surface-dim/40 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-dim mb-1.5">Telegram / Email</label>
                <input
                  type="text"
                  name="contact"
                  required
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="@username или email"
                  className="w-full px-4 py-3 rounded-xl bg-surface-3/50 border border-outline-variant text-on-surface placeholder:text-on-surface-dim/40 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-dim mb-1.5">Комментарий к заказу</label>
                <textarea
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Опишите детали проекта (необязательно)"
                  className="w-full px-4 py-3 rounded-xl bg-surface-3/50 border border-outline-variant text-on-surface placeholder:text-on-surface-dim/40 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-primary text-surface-0 font-bold text-lg hover:bg-primary-light hover:shadow-xl hover:shadow-primary/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Отправить заказ 🚀
              </button>
              <p className="text-center text-on-surface-dim text-xs">
                Оплата после согласования ТЗ. Нажимая кнопку, вы соглашаетесь на обработку данных.
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
