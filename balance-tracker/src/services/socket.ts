import { io, Socket } from 'socket.io-client';
import { INTEGRATION_ID } from './api';

class SocketService {
    private socket: Socket | null = null;

    connect(
        params: { address: string; signature: string; chain: string; chainType: string },
        onData: (data: any) => void,
        onError: (err: any) => void
    ) {
        if (this.socket) {
            this.socket.disconnect();
        }

        const { address, signature, chain, chainType } = params;

        // Construct the full URL as per the snippet
        const url = `https://api.xyra.network/balance?signature=${signature}&address=${address}&chainType=${chainType}&chain=${chain}&integrationId=${INTEGRATION_ID}`;

        this.socket = io(url, {
            transports: ['websocket'],
        });

        this.socket.on('connect', () => {
            console.log('Socket connected:', this.socket?.id);
        });

        // The snippet uses "balance" event, existing used "balance_update"
        // I will listen to "balance" as per snippet.
        this.socket.on('balance', (data) => {
            console.log('Balance event received:', data);
            onData(data);
        });

        this.socket.on('connect_error', (err) => {
            console.error('Connection error:', err.message);
            onError(err);
        });

        this.socket.on('error', (err) => {
            console.error('Socket error:', err);
            onError(err);
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }
}

export const socketService = new SocketService();
