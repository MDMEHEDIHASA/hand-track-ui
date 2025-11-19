export const formatDistance = (distance) => {
  return distance ? `${distance.toFixed(1)} px` : '0.0 px';
};

export const formatConfidence = (confidence) => {
  return confidence ? `${(confidence * 100).toFixed(1)}%` : '0.0%';
};

export const formatFPS = (fps) => {
  return fps ? Math.round(fps) : 0;
};

export const downloadJSON = (data, filename) => {
  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const getGestureColor = (gesture) => {
  const colors = {
    'Fist': '#e74c3c',
    'Open_Hand': '#2ecc71',
    'Peace_Sign': '#3498db',
    'Thumbs_Up': '#f39c12',
    'Pointing': '#9b59b6'
  };
  return colors[gesture] || '#95a5a6';
};

export const calculateVolumeColor = (volume) => {
  if (volume < 30) return '#e74c3c';
  if (volume < 70) return '#f39c12';
  return '#2ecc71';
};