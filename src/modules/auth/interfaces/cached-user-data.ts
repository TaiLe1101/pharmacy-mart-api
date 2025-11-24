export interface CachedUserData {
    phoneNumber: string;
    password: string;
    email?: string;
    referralCode?: string;
    userId?: number;
    otp: string;
    expiredAt: Date;
}
