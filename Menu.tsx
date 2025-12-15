import React from 'react';
import { CAKES } from '../constants';
import { Cake } from '../types';
import { Plus } from 'lucide-react';

interface MenuProps {
  addToCart: (item: Cake) => void;
}

const Menu: React.FC<MenuProps> = ({ addToCart }) => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl font-serif">
            Our Signature Menu
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Hand-crafted daily using the finest organic ingredients.
          </p>
        </div>

        <div className="mt-12 grid gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {CAKES.map((cake) => (
            <div key={cake.id} className="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
              <div className="w-full min-h-60 bg-gray-200 aspect-w-1 aspect-h-1 overflow-hidden group-hover:opacity-95 lg:h-60 lg:aspect-none">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-center object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-sm text-pink-600 font-bold uppercase tracking-wide">{cake.category}</p>
                        <h3 className="mt-1 text-xl font-bold text-gray-900 font-serif">
                            {cake.name}
                        </h3>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-bold">
                        ★ {cake.rating}
                    </span>
                </div>
                
                <p className="mt-1 text-sm text-gray-500 flex-1">
                  {cake.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xl font-bold text-gray-900">${cake.price}</p>
                  <button
                    onClick={() => addToCart(cake)}
                    className="flex items-center space-x-1 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
