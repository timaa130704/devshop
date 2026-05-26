export default function Hero() {
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container/50 border border-primary/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-sm font-medium text-primary-light">Принимаю заказы</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-5">
          Магазин <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">разработки</span>
        </h1>

        <p className="text-base sm:text-lg text-on-surface-dim max-w-xl mx-auto mb-8">
          Сайты, игры, приложения, боты — выберите нужное, добавьте в корзину и оформите заказ.
        </p>

        <a
          href="#catalog"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-primary text-surface-0 font-semibold hover:bg-primary-light hover:shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-0.5"
        >
          Перейти в каталог
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
