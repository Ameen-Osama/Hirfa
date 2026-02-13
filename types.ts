export enum UserRole {
    HOMEOWNER = 'HOMEOWNER',
    CRAFTSMAN = 'CRAFTSMAN',
    GUEST = 'GUEST'
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar: string;
    location: string;
    isVerified?: boolean;
}

export interface Job {
    id: string;
    title: string;
    category: string;
    status: 'pending' | 'active' | 'completed' | 'cancelled';
    date: string;
    price: number;
    description?: string;
    location?: string;
    craftsmanName?: string;
    homeownerName?: string;
    image?: string;
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: number;
    type: 'text' | 'image' | 'offer' | 'system';
    metadata?: any;
}

export interface Review {
    id: string;
    reviewerName: string;
    reviewerAvatar: string;
    rating: number;
    comment: string;
    date: string;
    image?: string;
}

export enum AppRoute {
    LOGIN = '/',
    HOME = '/home',
    CRAFTSMAN_PROFILE = '/craftsman/:id',
    CHAT = '/chat/:id',
    PAYMENT = '/payment/:id',
    JOB_COMPLETE = '/job-complete/:id',
    HOMEOWNER_PROFILE = '/profile',
    CRAFTSMAN_DASHBOARD = '/dashboard',
    VERIFICATION = '/verification',
    VERIFICATION_STATUS = '/verification-status'
}