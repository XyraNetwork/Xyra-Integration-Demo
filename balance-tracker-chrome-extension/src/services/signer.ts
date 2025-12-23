import CryptoJS from 'crypto-js';
import { API_KEY } from './api';

/* Sign nonce using Stream API key */
export function signNonce(nonce: string) {
    return CryptoJS.HmacSHA256(nonce, API_KEY).toString(
        CryptoJS.enc.Hex
    );
}

