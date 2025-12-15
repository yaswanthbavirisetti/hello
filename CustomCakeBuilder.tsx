import React, { useState } from 'react';
import { CustomCakeConfig } from '../types';
import { PRICES } from '../constants';
import { Sparkles, Check, Wand2 } from 'lucide-react';
import { generateCakeMessage } from '../services/geminiService';

interface CustomCakeBuilderProps {
  addCustomToCart: (config: CustomCakeConfig, price: number) => void;
}

const CustomCakeBuilder: React.FC<CustomCakeBuilderProps> = ({ addCustomToCart }) => {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<CustomCakeConfig>({
    size: '8inch',
    flavor: 'vanilla',
    filling: 'vanilla_custard',
    frosting: 'buttercream',
    toppings: [],
    message: '',
  });

  const [aiPrompt, setAiPrompt] = useState({ occasion: '', recipient: '' });
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const calculateTotal = () => {
    let total = PRICES.size[config.size] + PRICES.flavor[config.flavor] + PRICES.filling[config.filling] + PRICES.frosting[config.frosting];
    total += config.toppings.length * PRICES.topping;
    return total;
  };

  const handleToggleTopping = (topping: string) => {
    setConfig(prev => {
      if (prev.toppings.includes(topping)) {
        return { ...prev, toppings: prev.toppings.filter(t => t !== topping) };
      }
      return { ...prev, toppings: [...prev.toppings, topping] };
    });
  };

  const handleAiMessage = async () => {
    if (!aiPrompt.occasion || !aiPrompt.recipient) return;
    setIsLoadingAi(true);
    const suggestions = await generateCakeMessage(aiPrompt.occasion, aiPrompt.recipient);
    setAiSuggestions(suggestions);
    setIsLoadingAi(false);
  };

  const steps = [
    { id: 1, name: 'Size & Flavor' },
    { id: 2, name: 'Filling & Frosting' },
    { id: 3, name: 'Decoration' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 font-serif">Design Your Dream Cake</h2>
        <p className="mt-2 text-gray-500">Customize every layer to your perfection.</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center bg-white px-2">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                  step >= s.id ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > s.id ? <Check size={20} /> : s.id}
              </div>
              <span className={`mt-2 text-sm font-medium ${step >= s.id ? 'text-pink-600' : 'text-gray-500'}`}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        <div className="p-8">
          
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Size</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.keys(PRICES.size).map((sizeKey) => (
                    <button
                      key={sizeKey}
                      onClick={() => setConfig({ ...config, size: sizeKey as any })}
                      className={`p-4 border-2 rounded-xl text-center transition-all ${
                        config.size === sizeKey 
                          ? 'border-pink-500 bg-pink-50 text-pink-700' 
                          : 'border-gray-200 hover:border-pink-200'
                      }`}
                    >
                      <div className="text-lg font-bold capitalize">{sizeKey.replace('tier', ' Tier ')}</div>
                      <div className="text-sm text-gray-500 mt-1">${PRICES.size[sizeKey as keyof typeof PRICES.size]}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Flavor</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.keys(PRICES.flavor).map((flavorKey) => (
                    <button
                      key={flavorKey}
                      onClick={() => setConfig({ ...config, flavor: flavorKey as any })}
                      className={`p-4 border-2 rounded-xl text-left transition-all ${
                        config.flavor === flavorKey 
                          ? 'border-pink-500 bg-pink-50 text-pink-700' 
                          : 'border-gray-200 hover:border-pink-200'
                      }`}
                    >
                      <div className="font-bold capitalize">{flavorKey.replace('_', ' ')}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {PRICES.flavor[flavorKey as keyof typeof PRICES.flavor] > 0 ? `+$${PRICES.flavor[flavorKey as keyof typeof PRICES.flavor]}` : 'Included'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Filling</h3>
                <div className="grid grid-cols-2 gap-4">
                   {Object.keys(PRICES.filling).map((fillKey) => (
                    <button
                      key={fillKey}
                      onClick={() => setConfig({ ...config, filling: fillKey as any })}
                      className={`p-4 border-2 rounded-xl text-left transition-all ${
                        config.filling === fillKey 
                          ? 'border-pink-500 bg-pink-50 text-pink-700' 
                          : 'border-gray-200 hover:border-pink-200'
                      }`}
                    >
                      <div className="font-bold capitalize">{fillKey.replace('_', ' ')}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {PRICES.filling[fillKey as keyof typeof PRICES.filling] > 0 ? `+$${PRICES.filling[fillKey as keyof typeof PRICES.filling]}` : 'Included'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Frosting</h3>
                <div className="grid grid-cols-3 gap-4">
                   {Object.keys(PRICES.frosting).map((frostKey) => (
                    <button
                      key={frostKey}
                      onClick={() => setConfig({ ...config, frosting: frostKey as any })}
                      className={`p-4 border-2 rounded-xl text-left transition-all ${
                        config.frosting === frostKey 
                          ? 'border-pink-500 bg-pink-50 text-pink-700' 
                          : 'border-gray-200 hover:border-pink-200'
                      }`}
                    >
                      <div className="font-bold capitalize">{frostKey.replace('_', ' ')}</div>
                      <div className="text-xs text-gray-500 mt-1">
                         {PRICES.frosting[frostKey as keyof typeof PRICES.frosting] > 0 ? `+$${PRICES.frosting[frostKey as keyof typeof PRICES.frosting]}` : 'Included'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Toppings ($3 each)</h3>
                <div className="flex flex-wrap gap-3">
                  {['Fresh Berries', 'Macarons', 'Edible Flowers', 'Gold Leaf', 'Choco Drips', 'Sprinkles', 'Oreos'].map((top) => (
                    <button
                      key={top}
                      onClick={() => handleToggleTopping(top)}
                      className={`px-4 py-2 rounded-full border transition-all text-sm font-medium ${
                        config.toppings.includes(top)
                          ? 'bg-pink-600 text-white border-pink-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-pink-400'
                      }`}
                    >
                      {top}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-pink-50 p-6 rounded-xl border border-pink-100">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Message on Cake</h3>
                    <div className="flex items-center text-xs text-pink-600">
                        <Sparkles size={14} className="mr-1"/> AI Assistant
                    </div>
                </div>
                
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                  rows={3}
                  placeholder="e.g. Happy 5th Birthday, Leo!"
                  value={config.message}
                  onChange={(e) => setConfig({ ...config, message: e.target.value })}
                />

                <div className="mt-4 pt-4 border-t border-pink-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">Stuck? Let AI write it for you!</p>
                    <div className="flex gap-2 mb-2">
                        <input 
                            type="text" 
                            placeholder="Occasion (e.g. Anniversary)" 
                            className="flex-1 p-2 text-sm border rounded"
                            value={aiPrompt.occasion}
                            onChange={(e) => setAiPrompt({...aiPrompt, occasion: e.target.value})}
                        />
                         <input 
                            type="text" 
                            placeholder="Who is it for? (e.g. Wife)" 
                            className="flex-1 p-2 text-sm border rounded"
                            value={aiPrompt.recipient}
                            onChange={(e) => setAiPrompt({...aiPrompt, recipient: e.target.value})}
                        />
                    </div>
                    <button 
                        onClick={handleAiMessage}
                        disabled={isLoadingAi || !aiPrompt.occasion}
                        className="w-full flex items-center justify-center py-2 bg-white border border-pink-300 text-pink-700 rounded hover:bg-pink-50 text-sm font-medium disabled:opacity-50"
                    >
                        {isLoadingAi ? 'Thinking...' : <><Wand2 size={16} className="mr-2"/> Generate Ideas</>}
                    </button>
                    
                    {aiSuggestions.length > 0 && (
                        <div className="mt-3 grid gap-2">
                            {aiSuggestions.map((sug, i) => (
                                <button 
                                    key={i} 
                                    onClick={() => setConfig({...config, message: sug})}
                                    className="text-left text-sm p-2 bg-white rounded border border-gray-200 hover:border-pink-400 hover:text-pink-700 transition-colors"
                                >
                                    "{sug}"
                                </button>
                            ))}
                        </div>
                    )}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-8 py-6 flex items-center justify-between border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-500">Estimated Total</p>
            <p className="text-3xl font-bold text-gray-900">${calculateTotal()}</p>
          </div>
          <div className="flex gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 bg-pink-600 text-white rounded-lg font-medium hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={() => addCustomToCart(config, calculateTotal())}
                className="px-8 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-black transition-colors shadow-lg"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomCakeBuilder;
