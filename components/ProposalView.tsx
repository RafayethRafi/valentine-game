import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Position } from '../types';
import { getRandomPosition } from '../utils/random';
import { Heart } from 'lucide-react';

interface ProposalViewProps {
  onYes: () => void;
  onNoClick: () => void;
}

export const ProposalView: React.FC<ProposalViewProps> = ({ onYes, onNoClick }) => {
  // Use a ref for the button to get its dimensions
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const [noBtnPosition, setNoBtnPosition] = useState<Position | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // Initial sound effect ref (optional, browsers usually block autoplay but we can try)
  // We'll skip audio to keep it simple and avoid browser policy issues.

  const moveButton = useCallback(() => {
    if (noBtnRef.current) {
      const { width, height } = noBtnRef.current.getBoundingClientRect();
      const newPos = getRandomPosition(width, height);
      setNoBtnPosition(newPos);
      setAttempts(prev => prev + 1);
    }
  }, []);

  // Auto-trigger "Angry" state if the user chases too long
  useEffect(() => {
    if (attempts >= 10) {
      onNoClick();
    }
  }, [attempts, onNoClick]);

  const handleNoHover = () => {
    setIsHovered(true);
    moveButton();
  };

  const handleNoLeave = () => {
    setIsHovered(false);
  };

  // If the user tries to tab focus, move it as well
  const handleFocus = () => {
    moveButton();
  };

  const handleNoClick = (e: React.MouseEvent) => {
    // If they manage to click it (e.g. touch device or very fast), trigger the angry view
    // But let's give them a 10% chance to actually click it, otherwise it moves
    // This makes the "Angry" view rare and rewarding (or punishing!)
    const chance = Math.random();
    if (chance > 0.9 || attempts > 5) {
        onNoClick();
    } else {
        e.preventDefault();
        moveButton();
    }
  };

  return (
    <div className="relative w-full max-w-2xl flex flex-col items-center text-center space-y-12">
      <div className="animate-bounce">
         <Heart className="w-16 h-16 text-red-500 fill-red-500 drop-shadow-lg" />
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-red-600 title-font tracking-wide drop-shadow-sm px-4">
        Will you be my valentine? 🌹
      </h1>

      <div className="flex flex-row items-center justify-center gap-8 md:gap-16 w-full h-32 relative">
        <button
          onClick={onYes}
          className="z-10 px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-xl md:text-2xl font-bold rounded-full shadow-xl transition-transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-300 w-32 md:w-40"
        >
          Yes
        </button>

        <button
          ref={noBtnRef}
          onMouseEnter={handleNoHover}
          onMouseLeave={handleNoLeave}
          onFocus={handleFocus}
          onClick={handleNoClick}
          style={
            noBtnPosition
              ? {
                  position: 'fixed',
                  left: noBtnPosition.x,
                  top: noBtnPosition.y,
                  transition: 'all 0.2s ease-out', // Smooth transition makes it look like it's running
                }
              : {
                  position: 'relative',
                }
          }
          className={`
            px-8 py-4 bg-red-500 text-white text-xl md:text-2xl font-bold rounded-full shadow-xl 
            focus:outline-none focus:ring-4 focus:ring-red-300 w-32 md:w-40
            ${noBtnPosition ? 'z-50' : 'z-10'}
          `}
        >
          {attempts > 3 ? (attempts > 7 ? "No way!" : "Nope!") : "No"}
        </button>
      </div>

      <p className="text-pink-400 text-lg opacity-80 mt-8 min-h-[2rem]">
         {/* {attempts > 0 && attempts < 5 && "Try to catch me! 🏃‍♂️"} */}
         {attempts >= 5 && attempts < 10 && "You're persistent! 😅"}
         {attempts >= 10 && "Okay, stop it! 😠"}
      </p>
    </div>
  );
};