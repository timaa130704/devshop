export default function Footer() {
  return (
    <footer id="contact" className="py-10 border-t border-outline-variant bg-surface-1/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-sm">⚡</span>
            </div>
            <span className="font-bold tracking-tight">
              DEV<span className="text-primary">SHOP</span>
            </span>
          </a>

          {/* Contacts */}
          <div className="flex items-center gap-6 text-sm text-on-surface-dim">
            <span>Telegram: <span className="text-on-surface font-medium">@devcraft_studio</span></span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">hello@devcraft.studio</span>
          </div>

          {/* Social */}
          <div className="flex items-center gap-2">
            {['TG', 'GH', 'VK'].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-xl bg-surface-3/60 border border-outline-variant flex items-center justify-center text-xs font-bold text-on-surface-dim hover:text-primary hover:border-primary/30 transition-all"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <p className="text-center text-on-surface-dim text-xs mt-6">© 2024 DEVSHOP. Все права защищены.</p>
      </div>
    </footer>
  );
}
