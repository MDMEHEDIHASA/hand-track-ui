import.meta.env.VITE_API_URL

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const MODES = [
  { 
    id: 'audio', 
    name: 'Audio Control', 
    icon: 'Volume2', 
    color: 'purple',
    description: 'Control system volume by adjusting finger distance'
  },
  { 
    id: 'gesture', 
    name: 'Gesture Recognition', 
    icon: 'Hand', 
    color: 'blue',
    description: 'Recognize various hand gestures in real-time'
  },
  { 
    id: 'draw', 
    name: 'Air Drawing', 
    icon: 'Activity', 
    color: 'green',
    description: 'Draw in the air using your index finger'
  },
  { 
    id: 'mouse', 
    name: 'Virtual Mouse', 
    icon: 'MousePointer', 
    color: 'orange',
    description: 'Control cursor with hand, pinch to click'
  }
];

export const GESTURES = [
  'Fist', 'Open_Hand', 'Pointing', 'Peace_Sign', 'Thumbs_Up',
  'OK_Sign', 'Rock', 'Call_Me', 'Thumbs_Down', 'Victory',
  'ILoveYou', 'One', 'Two', 'Three', 'Four', 'Five',
  'Stop', 'Wave'
];

export const COLORS = {
  primary: '#667eea',
  secondary: '#764ba2',
  success: '#2ecc71',
  danger: '#e74c3c',
  warning: '#f39c12',
  info: '#3498db'
};

export const WS_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  FRAME_DATA: 'frame_data',
  CONNECTION_STATUS: 'connection_status',
  ERROR: 'error'
};