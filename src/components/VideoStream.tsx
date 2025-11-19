import React, { useRef, useEffect } from 'react';
import './VideoStream.css';

const VideoStream = ({ frameData, isRecording, selectedMode, drawingPoints }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (frameData && videoRef.current) {
      videoRef.current.src = `data:image/jpeg;base64,${frameData}`;
    }
  }, [frameData]);

  useEffect(() => {
    if (selectedMode === 'draw' && canvasRef.current && drawingPoints.length > 1) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = '#00ffff';
      ctx.shadowBlur = 10;
      
      ctx.beginPath();
      ctx.moveTo(drawingPoints[0].x, drawingPoints[0].y);
      
      for (let i = 1; i < drawingPoints.length; i++) {
        ctx.lineTo(drawingPoints[i].x, drawingPoints[i].y);
      }
      
      ctx.stroke();
    }
  }, [drawingPoints, selectedMode]);

  return (
    <div className="video-stream-container">
      <div className="video-wrapper">
        <img 
          ref={videoRef}
          alt="Hand Tracking Feed" 
          className="video-feed"
        />
        {selectedMode === 'draw' && (
          <canvas
            ref={canvasRef}
            width={640}
            height={480}
            className="drawing-canvas-overlay"
          />
        )}
        {isRecording && (
          <div className="recording-badge">
            <div className="rec-dot"></div>
            <span>REC</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoStream;