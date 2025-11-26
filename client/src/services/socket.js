import { io as ioClient } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || (process.env.REACT_APP_API_URL ? process.env.REACT_APP_API_URL.replace('/api','') : 'http://localhost:5000');
let socket = null;

export function initSocket() {
  if (!socket) {
    try {
      socket = ioClient(SOCKET_URL, { transports: ['websocket', 'polling'] });
    } catch (err) {
      console.warn('Socket.IO client failed to initialize:', err.message || err);
      socket = null;
    }
  }
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
