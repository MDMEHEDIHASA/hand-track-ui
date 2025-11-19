import React from 'react';
import './GestureLog.css';

const GestureLog = ({ gestures, maxEntries = 10 }) => {
  const recentGestures = gestures.slice(-maxEntries).reverse();

  return (
    <div className="gesture-log">
      <h3 className="log-title">Recent Gestures</h3>
      <div className="log-entries">
        {recentGestures.length === 0 ? (
          <div className="log-empty">No gestures detected yet</div>
        ) : (
          recentGestures.map((gesture, index) => (
            <div key={`${gesture.timestamp}-${index}`} className="log-entry">
              <span className="log-gesture">{gesture.name}</span>
              <span className="log-confidence">
                {(gesture.confidence * 100).toFixed(1)}%
              </span>
              <span className="log-time">
                {new Date(gesture.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GestureLog;