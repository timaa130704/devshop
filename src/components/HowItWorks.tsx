const steps = [
  {
    num: '01',
    icon: '🛒',
    title: 'Выберите услуги',
    desc: 'Добавьте нужные товары из каталога в корзину.',
  },
  {
    num: '02',
    icon: '📝',
    title: 'Оформите заказ',
    desc: 'Заполните форму с контактами и описанием проекта.',
  },
  {
    num: '03',
    icon: '💬',
    title: 'Обсуждение',
    desc: 'Я свяжусь с вами, уточню детали и согласую ТЗ.',
  },
  {
    num: '04',
    icon: '🚀',
    title: 'Получите результат',
    desc: 'Разработка, тестирование и передача готового продукта.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-16 md:py-20 bg-surface-1/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">
            Как это <span className="text-primary">работает</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="relative bg-surface-2/50 border border-outline-variant rounded-2xl p-6 hover:border-primary/20 hover:bg-surface-2 transition-all duration-300 group"
            >
              {/* Connector */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-outline-variant" />
              )}

              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">{step.icon}</span>
                <span className="text-3xl font-black text-primary/15 group-hover:text-primary/30 transition-colors">
                  {step.num}
                </span>
              </div>
              <h3 className="font-bold mb-1.5 group-hover:text-primary transition-colors">{step.title}</h3>
              <p className="text-on-surface-dim text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
