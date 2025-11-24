import { HmacSHA256 } from 'crypto-js';

export interface PaymentParams {
    amount: number;
    cancelUrl: string;
    description: string;
    orderCode: number;
    returnUrl: string;
}

export const generatePaymentSignature = (
    params: PaymentParams,
    checksumKey: string,
) => {
    // Sort params alphabetically and create string
    const dataString = [
        `amount=${params.amount}`,
        `cancelUrl=${params.cancelUrl}`,
        `description=${params.description}`,
        `orderCode=${params.orderCode}`,
        `returnUrl=${params.returnUrl}`,
    ].join('&');

    // Create HMAC SHA256 hash using crypto-js
    const checksum = HmacSHA256(dataString, checksumKey).toString();
    return checksum;
};
