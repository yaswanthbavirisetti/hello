import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import CustomCakeBuilder from './components/CustomCakeBuilder';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AIConsultant from './components/AIConsultant';
import { Page, CartItem, Cake, CustomCakeConfig } from './types';

function App() {
  const [page, setPage] = useState<Page>(Page.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const addToCart = (cake: Cake) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === cake.id && item.type === 'predefined');
      if (existing) {
        return prev.map(item => 
          item.id === cake.id && item.type === 'predefined' 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, {
        id: cake.id,
        type: 'predefined',
        name: cake.name,
        price: cake.price,
        quantity: 1,
        image: cake.image
      }];
    });
    setIsCartOpen(true);
  };

  const addCustomToCart = (config: CustomCakeConfig, price: number) => {
    const newItem: CartItem = {
      id: `custom-${Date.now()}`,
      type: 'custom',
      name: `Custom ${config.size} Cake`,
      price: price,
      quantity: 1,
      details: `${config.flavor}, ${config.filling}, ${config.frosting}${config.message ? `, Msg: "${config.message}"` : ''}`,
      image: 'https://picsum.photos/seed/customcake/200/200'
    };
    setCart(prev => [...prev, newItem]);
    setPage(Page.HOME);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setPage(Page.HOME);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        currentPage={page} 
        setPage={setPage} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
      />

      <main>
        {page === Page.HOME && (
          <>
            <Hero setPage={setPage} />
            <div className="py-12 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-extrabold text-gray-900 font-serif">Featured Delights</h2>
                </div>
                {/* Reusing Menu component but could filter for featured */}
                 <Menu addToCart={addToCart} />
              </div>
            </div>
          </>
        )}

        {page === Page.MENU && <Menu addToCart={addToCart} />}
        
        {page === Page.CUSTOM && <CustomCakeBuilder addCustomToCart={addCustomToCart} />}
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
             <h3 className="text-xl font-bold font-serif mb-4">SweetDreams Bakery</h3>
             <p className="text-gray-400">Making life sweeter, one cake at a time.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Visit Us</h4>
            <p className="text-gray-400">123 Baker Street</p>
            <p className="text-gray-400">Sweet City, SC 12345</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <p className="text-gray-400">Mon-Fri: 8am - 8pm</p>
            <p className="text-gray-400">Sat-Sun: 9am - 6pm</p>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        removeItem={removeFromCart}
        onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
        onSuccess={handleCheckoutSuccess}
      />

      <AIConsultant />
    </div>
  );
}

export default App;
