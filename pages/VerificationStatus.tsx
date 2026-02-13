import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

const VerificationStatus: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col justify-center items-center max-w-md mx-auto p-6 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <span className="material-symbols-outlined text-primary text-5xl">pending_actions</span>
            </div>
            
            <h1 className="text-2xl font-bold dark:text-white mb-2">طلبك قيد المراجعة</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                نحن نعمل حالياً على التحقق من صحة بياناتك. ستصلك رسالة تأكيد في غضون 24-48 ساعة.
            </p>

            <div className="bg-white dark:bg-[#1a2633] rounded-xl p-5 w-full text-right mb-8 shadow-sm">
                <h3 className="font-bold mb-4 dark:text-white">ما هي الخطوات التالية؟</h3>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">1</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300">فحص الهوية والشهادات</p>
                    </li>
                    <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">2</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300">التواصل مع المراجع المهنية</p>
                    </li>
                    <li className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">3</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300">تفعيل الحساب وبدء استقبال الطلبات</p>
                    </li>
                </ul>
            </div>

            <button onClick={() => navigate(AppRoute.CRAFTSMAN_DASHBOARD)} className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary-dark">
                العودة للوحة التحكم
            </button>
        </div>
    );
};

export default VerificationStatus;