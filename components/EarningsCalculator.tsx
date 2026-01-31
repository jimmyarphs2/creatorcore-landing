import React, { useState, useEffect } from 'react';
import { CalculatorState } from '../types';
import { Info } from 'lucide-react';

const Tooltip = ({ content }: { content: string }) => (
  <div className="group relative inline-flex items-center ml-2">
    <Info className="w-4 h-4 text-gray-500 hover:text-wealth-gold cursor-help transition-colors" />
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-48 border border-wealth-700 z-50 leading-relaxed text-center">
      {content}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
    </div>
  </div>
);

export const EarningsCalculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    followers: 2000,
    conversionRate: 2, // 2%
    price: 29, // $29
  });

  const [monthlyEarnings, setMonthlyEarnings] = useState(0);

  useEffect(() => {
    const customers = Math.floor(state.followers * (state.conversionRate / 100));
    setMonthlyEarnings(customers * state.price);
  }, [state]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof CalculatorState) => {
    setState(prev => ({ ...prev, [field]: Number(e.target.value) }));
  };

  return (
    <div className="bg-wealth-800 p-8 rounded-2xl border border-wealth-700 shadow-2xl max-w-2xl mx-auto">
      <h3 className="text-2xl font-serif text-white mb-6 text-center">
        Realistic Earning Potential
      </h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-gray-400 mb-2 items-center">
            <div className="flex items-center">
              <span>Follower Count</span>
              <Tooltip content="Total audience across all platforms. You only need to move a small percentage." />
            </div>
            <span className="text-wealth-gold font-bold">{state.followers.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="500" 
            max="50000" 
            step="100"
            value={state.followers}
            onChange={(e) => handleSliderChange(e, 'followers')}
            className="w-full h-2 bg-wealth-700 rounded-lg appearance-none cursor-pointer accent-wealth-gold"
          />
        </div>

        <div>
          <div className="flex justify-between text-gray-400 mb-2 items-center">
             <div className="flex items-center">
              <span>True Fans (Conversion)</span>
              <Tooltip content="Percentage of followers who buy. Owned platforms average 2-5% vs 0.1% on social media." />
            </div>
            <span className="text-wealth-gold font-bold">{state.conversionRate}%</span>
          </div>
          <input 
            type="range" 
            min="0.5" 
            max="10" 
            step="0.5"
            value={state.conversionRate}
            onChange={(e) => handleSliderChange(e, 'conversionRate')}
            className="w-full h-2 bg-wealth-700 rounded-lg appearance-none cursor-pointer accent-wealth-gold"
          />
          <p className="text-xs text-gray-500 mt-1">Industry average for owned platforms is 1-5%</p>
        </div>

        <div>
           <div className="flex justify-between text-gray-400 mb-2 items-center">
             <div className="flex items-center">
              <span>Product Price / Month</span>
              <Tooltip content="Monthly subscription cost or one-time product value per customer." />
            </div>
            <span className="text-wealth-gold font-bold">${state.price}</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="200" 
            step="1"
            value={state.price}
            onChange={(e) => handleSliderChange(e, 'price')}
            className="w-full h-2 bg-wealth-700 rounded-lg appearance-none cursor-pointer accent-wealth-gold"
          />
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-wealth-700 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Potential Monthly Recurring Revenue</p>
        <div className="text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
          ${monthlyEarnings.toLocaleString()}
          <span className="text-xl text-gray-500 ml-1">/mo</span>
        </div>
        <p className="mt-4 text-sm text-gray-500 italic">
          *With just {state.followers.toLocaleString()} followers, you could earn this independently.
        </p>
      </div>
    </div>
  );
};