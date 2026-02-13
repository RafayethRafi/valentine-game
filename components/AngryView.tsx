import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface AngryViewProps {
  onForgive: () => void;
}

export const AngryView: React.FC<AngryViewProps> = ({ onForgive }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6 animate-shake p-4 bg-white rounded-3xl shadow-2xl max-w-md mx-auto border-4 border-red-500">
      <h2 className="text-3xl md:text-4xl font-extrabold text-red-600 uppercase tracking-widest drop-shadow-md">
        I said NO! 🔫
      </h2>

      <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-red-200 bg-black">
         <img 
            src="/no.png"
            alt="Angry Cat with Gun"
            className="w-full h-full object-cover"
         />
      </div>

      <p className="text-lg font-medium text-gray-800">
        You forced my hand... <br/>
        Just click Yes already!
      </p>

      <button
        onClick={onForgive}
        className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-lg transition-colors flex items-center gap-2"
      >
        <ArrowLeft size={20} />
        Okay, I'm sorry
      </button>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};