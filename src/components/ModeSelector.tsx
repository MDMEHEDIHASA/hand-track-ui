import React from 'react';
import { Volume2, Hand, Activity, MousePointer } from 'lucide-react';
import './ModeSelector.css';

const ModeSelector = ({ selectedMode, onModeChange, disabled }) => {
  const modes = [
    { id: 'audio', name: 'Audio Control', icon: Volume2, color: 'purple' },
    { id: 'gesture', name: 'Gesture Recognition', icon: Hand, color: 'blue' },
    { id: 'draw', name: 'Air Drawing', icon: Activity, color: 'green' },
    { id: 'mouse', name: 'Virtual Mouse', icon: MousePointer, color: 'orange' }
  ];

  return (
    <div className="mode-selector">
      {modes.map(mode => {
        const Icon = mode.icon;
        const isActive = selectedMode === mode.id;
        
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            disabled={disabled}
            className={`mode-button ${isActive ? 'active' : ''} mode-${mode.color}`}
          >
            <div className="mode-icon-wrapper">
              <Icon size={32} />
            </div>
            <span className="mode-name">{mode.name}</span>
            {isActive && <div className="mode-active-indicator"></div>}
          </button>
        );
      })}
    </div>
  );
};

export default ModeSelector;