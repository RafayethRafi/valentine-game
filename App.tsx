import React from 'react';
import { ValentineApp } from './components/ValentineApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center overflow-hidden relative selection:bg-pink-300">
      <ValentineApp />
{/*       
      <div className="absolute bottom-4 text-pink-300 text-xs text-center w-full pointer-events-none">
        Made with ❤️
      </div> */}
    </div>
  );
};

export default App;