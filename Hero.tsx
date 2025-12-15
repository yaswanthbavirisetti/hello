import React from 'react';
import { Page } from '../types';
import { ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  setPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  return (
    <div className="relative overflow-hidden bg-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-pink-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl font-serif">
                <span className="block xl:inline">Baking memories,</span>{' '}
                <span className="block text-pink-600 xl:inline">one slice at a time.</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                From our award-winning signature truffle cakes to completely customized masterpieces. Experience the sweetness of perfection crafted daily in our kitchen.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={() => setPage(Page.MENU)}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 md:py-4 md:text-lg transition-all"
                  >
                    Order Now
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button
                    onClick={() => setPage(Page.CUSTOM)}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-pink-700 bg-pink-100 hover:bg-pink-200 md:py-4 md:text-lg transition-all"
                  >
                    Custom Design <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="mt-8 flex items-center space-x-2 text-sm text-gray-500 sm:justify-center lg:justify-start">
                 <div className="flex text-yellow-400">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                 </div>
                 <span>Loved by 5000+ happy customers</span>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://picsum.photos/seed/bakeryhero/1600/900"
          alt="Delicious cake display"
        />
      </div>
    </div>
  );
};

export default Hero;
