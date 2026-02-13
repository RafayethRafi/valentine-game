import React from 'react';
import { RefreshCcw } from 'lucide-react';

interface SuccessViewProps {
  onReset: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ onReset }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 animate-fade-in-up">
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-300">
        <img 
          src="/yes.png"
          alt="Happy Cats Cuddling" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-4">
             <span className="text-white font-bold text-xl">Yay! ❤️</span>
        </div>
      </div>

      <h2 className="text-4xl md:text-5xl font-bold text-green-600 title-font">
        I knew you'd say Yes!
      </h2>
      
      {/* <p className="text-xl text-gray-700 max-w-md">
        Best decision ever. See you on the 14th! 😘
      </p> */}

      <button 
        onClick={onReset}
        className="mt-8 flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <RefreshCcw size={16} />
        <span>Play again</span>
      </button>
    </div>
  );
};
