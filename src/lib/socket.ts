import { io, Socket } from 'socket.io-client';

// Singleton for socket connection
let socket: Socket | undefined;

export const getSocket = () => {
    if (!socket) {
        socket = io('http://localhost:4000', {
            transports: ['websocket'],
            autoConnect: true,
        });
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = undefined;
    }
};
