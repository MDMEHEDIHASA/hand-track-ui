import React from 'react';
import { Play, Square, Download } from 'lucide-react';
import './ControlPanel.css';

const ControlPanel = ({
  isTracking,
  isRecording,
  onStartTracking,
  onStopTracking,
  onToggleRecording,
  onClearDrawing,
  onDownloadData,
  selectedMode,
  loading
}) => {
  return (
    <div className="control-panel">
      <div className="control-group">
        {!isTracking ? (
          <button 
            onClick={onStartTracking} 
            className="control-btn btn-start"
            disabled={loading}
          >
            <Play size={20} />
            <span>{loading ? 'Starting...' : 'Start Tracking'}</span>
          </button>
        ) : (
          <button 
            onClick={onStopTracking} 
            className="control-btn btn-stop"
            disabled={loading}
          >
            <Square size={20} />
            <span>Stop Tracking</span>
          </button>
        )}

        <button 
          onClick={onToggleRecording}
          className={`control-btn ${isRecording ? 'btn-stop-rec' : 'btn-record'}`}
          disabled={!isTracking}
        >
          {isRecording ? <Square size={20} /> : <Play size={20} />}
          <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
        </button>

        {selectedMode === 'draw' && (
          <button 
            onClick={onClearDrawing}
            className="control-btn btn-clear"
            disabled={!isTracking}
          >
            <span>Clear Drawing</span>
          </button>
        )}

        <button 
          onClick={onDownloadData}
          className="control-btn btn-download"
        >
          <Download size={20} />
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;