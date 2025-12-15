import React, { useState } from 'react';
import { Page } from '../types';
import { ShoppingBag, Menu as MenuIcon, X, CakeSlice } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  cartCount: number;
  openCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, cartCount, openCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', value: Page.HOME },
    { label: 'Our Menu', value: Page.MENU },
    { label: 'Design Your Cake', value: Page.CUSTOM },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => setPage(Page.HOME)}
          >
            <div className="bg-pink-500 p-2 rounded-full text-white mr-3">
              <CakeSlice size={24} />
            </div>
            <span className="font-serif text-2xl font-bold text-gray-900 tracking-tight">
              SweetDreams <span className="text-pink-600">Bakery</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => setPage(link.value)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  currentPage === link.value
                    ? 'text-pink-600 border-b-2 border-pink-600'
                    : 'text-gray-500 hover:text-pink-500'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Cart Icon */}
          <div className="flex items-center space-x-4">
            <button 
              className="relative p-2 text-gray-600 hover:text-pink-600 transition-colors"
              onClick={openCart}
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-pink-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setPage(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentPage === link.value
                    ? 'bg-pink-50 text-pink-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
