import { useEffect, useCallback, useState } from 'react';
import socketService from '../services/socket';
import { WS_EVENTS } from '../utils/constants';

export const useWebSocket = (onFrameData) => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    socketService.connect();

    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    socketService.subscribe('connected', handleConnect);
    
    socketService.on(WS_EVENTS.FRAME_DATA, onFrameData);

    return () => {
      socketService.unsubscribe('connected', handleConnect);
      socketService.off(WS_EVENTS.FRAME_DATA, onFrameData);
    };
  }, [onFrameData]);

  return { isConnected };
};