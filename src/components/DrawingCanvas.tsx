import React, { useRef, useEffect } from 'react';
import './DrawingCanvas.css';

const DrawingCanvas = ({ drawingPoints, width = 640, height = 480 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);

    if (drawingPoints.length < 2) return;

    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.moveTo(drawingPoints[0].x, drawingPoints[0].y);

    for (let i = 1; i < drawingPoints.length; i++) {
      ctx.lineTo(drawingPoints[i].x, drawingPoints[i].y);
    }

    ctx.stroke();

    // Draw points
    drawingPoints.forEach((point, i) => {
      if (i % 3 === 0) { // Draw every 3rd point for performance
        ctx.beginPath();
        ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#00ffff';
        ctx.fill();
      }
    });
  }, [drawingPoints, width, height]);

  return (
    <div className="drawing-canvas-container">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="drawing-canvas"
      />
      {drawingPoints.length > 0 && (
        <div className="drawing-stats">
          {drawingPoints.length} points
        </div>
      )}
    </div>
  );
};

export default DrawingCanvas;