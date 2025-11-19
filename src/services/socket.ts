import { io } from 'socket.io-client';
import { API_BASE_URL, WS_EVENTS } from '../utils/constants';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket?.connected) {
      console.log('Socket already connected');
      return this.socket;
    }

    this.socket = io(API_BASE_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    this.socket.on(WS_EVENTS.CONNECT, () => {
      console.log('✓ WebSocket connected');
      this.notifyListeners('connected', true);
    });

    this.socket.on(WS_EVENTS.DISCONNECT, () => {
      console.log('✗ WebSocket disconnected');
      this.notifyListeners('connected', false);
    });

    this.socket.on(WS_EVENTS.CONNECTION_STATUS, (data) => {
      console.log('Connection status:', data);
    });

    this.socket.on(WS_EVENTS.ERROR, (error) => {
      console.error('Socket error:', error);
      this.notifyListeners('error', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event, callback) {
    if (!this.socket) {
      this.connect();
    }
    this.socket.on(event, callback);
  }

  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  emit(event, data) {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }

  subscribe(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, []);
    }
    this.listeners.get(key).push(callback);
  }

  unsubscribe(key, callback) {
    if (this.listeners.has(key)) {
      const callbacks = this.listeners.get(key);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  notifyListeners(key, data) {
    if (this.listeners.has(key)) {
      this.listeners.get(key).forEach(callback => callback(data));
    }
  }
}

export default new SocketService();