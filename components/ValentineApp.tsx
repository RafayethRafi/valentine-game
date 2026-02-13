import React, { useState } from 'react';
import { ViewState } from '../types';
import { ProposalView } from './ProposalView';
import { SuccessView } from './SuccessView';
import { AngryView } from './AngryView';
import { AnimatePresence, motion } from 'framer-motion';

export const ValentineApp: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.PROPOSAL);

  const handleYes = () => setViewState(ViewState.SUCCESS);
  const handleNoClick = () => setViewState(ViewState.ANGRY);
  const handleReset = () => setViewState(ViewState.PROPOSAL);

  const renderView = () => {
    switch (viewState) {
      case ViewState.SUCCESS:
        return <SuccessView key="success" onReset={handleReset} />;
      case ViewState.ANGRY:
        return <AngryView key="angry" onForgive={handleReset} />;
      case ViewState.PROPOSAL:
      default:
        return <ProposalView key="proposal" onYes={handleYes} onNoClick={handleNoClick} />;
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {renderView()}
    </div>
  );
};
