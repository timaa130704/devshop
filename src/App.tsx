import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import HowItWorks from './components/HowItWorks';
import Checkout from './components/Checkout';
import Cart from './components/Cart';
import Footer from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-surface-0 text-on-surface font-sans antialiased">
        <Navbar />
        <Hero />
        <Catalog />
        <HowItWorks />
        <Checkout />
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}
