import React from 'react';
import { Activity, Volume2, Hand } from 'lucide-react';
import { formatFPS, formatDistance, formatConfidence } from '../utils/helpers';
import './MetricsDisplay.css';

const MetricsDisplay = ({ metrics, selectedMode }) => {
  return (
    <div className="metrics-display">
      {/* FPS Metric */}
      <div className="metric-card">
        <div className="metric-header">
          <Activity size={24} />
          <h3>Performance</h3>
        </div>
        <div className="metric-value">{formatFPS(metrics.fps)} FPS</div>
        <div className="metric-bar">
          <div 
            className="metric-bar-fill fps-fill"
            style={{ width: `${Math.min((metrics.fps / 60) * 100, 100)}%` }}
          ></div>
        </div>
        <p className="metric-label">Target: 60 FPS</p>
      </div>

      {/* Audio Mode Metrics */}
      {selectedMode === 'audio' && (
        <>
          <div className="metric-card">
            <div className="metric-header">
              <h3>Finger Distance</h3>
            </div>
            <div className="metric-value distance-value">
              {formatDistance(metrics.distance)}
            </div>
            <p className="metric-label">Thumb ↔ Index Finger</p>
          </div>

          <div className="metric-card volume-card">
            <div className="metric-header">
              <Volume2 size={24} />
              <h3>System Volume</h3>
            </div>
            <div className="metric-value volume-value">{metrics.volume}%</div>
            <div className="volume-bar-container">
              <div className="volume-bar">
                <div 
                  className="volume-bar-fill"
                  style={{ 
                    width: `${metrics.volume}%`,
                    background: getVolumeGradient(metrics.volume)
                  }}
                ></div>
              </div>
            </div>
            <p className="metric-label">Move fingers to control</p>
          </div>
        </>
      )}

      {/* Gesture Mode Metrics */}
      {selectedMode === 'gesture' && (
        <div className="metric-card gesture-card">
          <div className="metric-header">
            <Hand size={24} />
            <h3>Detected Gesture</h3>
          </div>
          <div className="gesture-display">
            <div className="gesture-name">{metrics.gesture || 'None'}</div>
            <div className="gesture-confidence">
              <span className="confidence-label">Confidence:</span>
              <span className="confidence-value">
                {formatConfidence(metrics.confidence)}
              </span>
            </div>
            <div className="confidence-bar">
              <div 
                className="confidence-bar-fill"
                style={{ width: `${(metrics.confidence || 0) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Draw Mode Info */}
      {selectedMode === 'draw' && (
        <div className="metric-card draw-card">
          <div className="metric-header">
            <h3>Air Drawing</h3>
          </div>
          <div className="draw-info">
            <p className="draw-instruction">
              ✏️ Use your index finger to draw
            </p>
            <p className="draw-instruction">
              🎨 Your strokes appear in cyan
            </p>
            <p className="draw-instruction">
              🗑️ Click "Clear" to reset canvas
            </p>
          </div>
        </div>
      )}

      {/* Mouse Mode Info */}
      {selectedMode === 'mouse' && (
        <div className="metric-card mouse-card">
          <div className="metric-header">
            <h3>Virtual Mouse</h3>
          </div>
          <div className="mouse-info">
            <p className="mouse-instruction">
              👆 Move hand to control cursor
            </p>
            <p className="mouse-instruction">
              🤏 Pinch thumb and index to click
            </p>
            <p className="mouse-instruction">
              📍 Red crosshair shows position
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const getVolumeGradient = (volume) => {
  if (volume < 30) return 'linear-gradient(90deg, #e74c3c, #c0392b)';
  if (volume < 70) return 'linear-gradient(90deg, #f39c12, #e67e22)';
  return 'linear-gradient(90deg, #2ecc71, #27ae60)';
};

export default MetricsDisplay;