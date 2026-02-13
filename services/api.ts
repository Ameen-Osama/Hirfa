import { User, UserRole } from '../types';
import { MOCK_USER_HOMEOWNER, MOCK_USER_CRAFTSMAN } from '../constants';

// Simulate network delay to mimic real-world latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class ApiError extends Error {
    constructor(public message: string, public status: number) {
        super(message);
    }
}

export const api = {
    /**
     * Simulates a login request
     */
    login: async (email: string, role: UserRole): Promise<User> => {
        await delay(1000); // Simulate network request latency
        
        // Basic mock validation
        if (!email.includes('@')) {
             throw new ApiError('البريد الإلكتروني غير صحيح', 400);
        }

        // Return mock user based on role
        if (role === UserRole.HOMEOWNER) {
            return { ...MOCK_USER_HOMEOWNER, email }; // Update email to match input
        } else {
            return { ...MOCK_USER_CRAFTSMAN, email };
        }
    },

    /**
     * Simulates fetching current user profile
     */
    fetchUserProfile: async (): Promise<User> => {
        await delay(500);
        // In a real app, this would use a token. 
        // For now, we'll just return a mock response assuming session validity is handled in AuthContext
        return MOCK_USER_HOMEOWNER; 
    }
};