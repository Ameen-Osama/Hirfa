import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole, AppRoute } from '../types';

const Login: React.FC = () => {
    const { login, isAuthenticated, error } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.HOMEOWNER);
    const [email, setEmail] = useState("user@example.com");
    const [password, setPassword] = useState("password");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (isAuthenticated) {
            const from = location.state?.from?.pathname || (selectedRole === UserRole.HOMEOWNER ? AppRoute.HOME : AppRoute.CRAFTSMAN_DASHBOARD);
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, selectedRole, location]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!email || !password) return;

        setIsSubmitting(true);
        try {
            await login(email, selectedRole);
            // Navigation handled by useEffect
        } catch (err) {
            // Error handled by context and displayed below
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-[#101922] p-6 justify-center items-center max-w-md mx-auto w-full">
            <div className="w-full mb-8 text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-primary rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined text-white text-4xl">handyman</span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">مرحباً بك في حرفة</h1>
                <p className="text-gray-500 dark:text-gray-400">سوق الحرفيين الأول في السودان</p>
            </div>

            <div className="w-full bg-gray-50 dark:bg-gray-800/50 p-1 rounded-xl flex mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                <button 
                    type="button"
                    onClick={() => setSelectedRole(UserRole.HOMEOWNER)}
                    className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${selectedRole === UserRole.HOMEOWNER ? 'bg-white dark:bg-gray-700 text-primary shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                >
                    عميل
                </button>
                <button 
                    type="button"
                    onClick={() => setSelectedRole(UserRole.CRAFTSMAN)}
                    className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${selectedRole === UserRole.CRAFTSMAN ? 'bg-white dark:bg-gray-700 text-primary shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                >
                    حرفي
                </button>
            </div>

            <form onSubmit={handleLogin} className="w-full space-y-4 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 p-3 rounded-xl text-sm font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">البريد الإلكتروني</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="example@mail.com"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">كلمة المرور</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="••••••••"
                        required
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    ) : (
                        <>
                            <span>تسجيل الدخول</span>
                            <span className="material-symbols-outlined rotate-180">login</span>
                        </>
                    )}
                </button>
            </form>

            <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                ليس لديك حساب؟ <a href="#" className="text-primary font-bold hover:underline">سجل الآن</a>
            </p>
        </div>
    );
};

export default Login;