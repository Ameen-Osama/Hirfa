import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppRoute } from '../types';
import { useAuth } from '../context/AuthContext';

const BottomNav: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    const isActive = (path: string) => location.pathname === path;

    if (!user) return null;

    // Don't show on chat, login, verification
    const hiddenRoutes = [
        '/login', 
        '/verification', 
        '/verification-status', 
        '/job-complete',
        '/payment'
    ];
    if (hiddenRoutes.some(r => location.pathname.includes(r)) || location.pathname.startsWith('/chat')) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-[#111a22] border-t border-gray-200 dark:border-gray-800 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <button 
                onClick={() => navigate(user.role === 'HOMEOWNER' ? AppRoute.HOME : AppRoute.CRAFTSMAN_DASHBOARD)}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive(user.role === 'HOMEOWNER' ? AppRoute.HOME : AppRoute.CRAFTSMAN_DASHBOARD) ? 'text-primary' : 'text-[#617589] dark:text-[#93a8b9] hover:text-primary'}`}
            >
                <span className="material-symbols-outlined fill-current">home</span>
                <span className="text-[10px] font-medium">الرئيسية</span>
            </button>
            
            <button className="flex flex-col items-center gap-1 text-[#617589] dark:text-[#93a8b9] hover:text-primary transition-colors">
                <span className="material-symbols-outlined">search</span>
                <span className="text-[10px] font-medium">بحث</span>
            </button>

            <button className="flex flex-col items-center gap-1 text-[#617589] dark:text-[#93a8b9] hover:text-primary transition-colors">
                <span className="material-symbols-outlined">receipt_long</span>
                <span className="text-[10px] font-medium">طلباتي</span>
            </button>

            <button className="flex flex-col items-center gap-1 text-[#617589] dark:text-[#93a8b9] hover:text-primary transition-colors">
                <span className="material-symbols-outlined">chat</span>
                <span className="text-[10px] font-medium">الرسائل</span>
            </button>

            <button 
                onClick={() => navigate(AppRoute.HOMEOWNER_PROFILE)}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive(AppRoute.HOMEOWNER_PROFILE) ? 'text-primary' : 'text-[#617589] dark:text-[#93a8b9] hover:text-primary'}`}
            >
                <span className="material-symbols-outlined fill-current">person</span>
                <span className="text-[10px] font-medium">حسابي</span>
            </button>
        </div>
    );
};

export default BottomNav;