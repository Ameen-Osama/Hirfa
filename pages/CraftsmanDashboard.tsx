import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppRoute } from '../types';

const CraftsmanDashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 max-w-md mx-auto">
            <div className="flex items-center justify-between p-4 bg-white dark:bg-[#111a22] sticky top-0 z-10 shadow-sm">
                 <button onClick={() => {logout(); navigate('/');}} className="p-2"><span className="material-symbols-outlined dark:text-white">logout</span></button>
                 <h2 className="font-bold text-lg dark:text-white">لوحة التحكم</h2>
                 <button className="p-2 relative">
                    <span className="material-symbols-outlined dark:text-white">notifications</span>
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                 </button>
            </div>

            {/* Stats */}
            <div className="p-4 flex gap-3">
                <div className="flex-1 bg-white dark:bg-[#1a2633] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                        <span className="text-xs font-medium text-gray-500">الأرباح (شهري)</span>
                    </div>
                    <p className="text-xl font-bold dark:text-white">١٥٠,٠٠٠ ج</p>
                    <p className="text-xs text-green-600 font-bold mt-1 flex items-center gap-1"><span className="material-symbols-outlined text-xs">trending_up</span> ١٢٪</p>
                </div>
                <div className="flex-1 bg-white dark:bg-[#1a2633] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                     <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-primary">verified_user</span>
                        <span className="text-xs font-medium text-gray-500">قوة الملف</span>
                    </div>
                    <p className="text-xl font-bold dark:text-white">٨٥٪</p>
                     <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded-full w-fit mt-1">
                        <span className="material-symbols-outlined text-[10px]">check_circle</span>
                        <span className="text-[10px] font-bold">موثق</span>
                    </div>
                </div>
            </div>

            {/* Leads */}
            <div className="px-4 mb-6">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-lg dark:text-white">فرص جديدة</h3>
                    <button className="text-primary text-sm font-bold">عرض الكل</button>
                </div>
                
                <div className="bg-white dark:bg-[#1a2633] rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="h-32 bg-gray-200 relative">
                        <img src="https://picsum.photos/seed/acleak/500/300" className="w-full h-full object-cover" alt="Leak" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">تكييف</span>
                                <span className="text-gray-300 text-xs">منذ ١٥ دقيقة</span>
                            </div>
                            <h4 className="text-white font-bold">صيانة مكيف اسبلت</h4>
                        </div>
                    </div>
                    <div className="p-4">
                        <div className="flex gap-3 mb-3">
                            <img src="https://picsum.photos/seed/homeowner/100/100" className="w-10 h-10 rounded-full" alt="User" />
                            <div>
                                <p className="font-bold text-sm dark:text-white">محمد أحمد</p>
                                <p className="text-xs text-gray-500 flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span> الخرطوم، العمارات</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                            المكيف ينقط موية داخل الغرفة والصوت عالي جداً...
                        </p>
                        <div className="flex gap-2">
                             <button className="flex-1 bg-primary text-white text-sm font-bold py-2 rounded-lg shadow-md hover:bg-primary-dark">قبول</button>
                             <button onClick={() => navigate('/chat/u1')} className="flex-1 border border-gray-200 dark:border-gray-700 text-sm font-bold py-2 rounded-lg dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">تفاوض</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Jobs */}
            <div className="px-4 mb-20">
                <h3 className="font-bold text-lg mb-3 dark:text-white">المهام الجارية</h3>
                <div className="bg-white dark:bg-[#1a2633] p-4 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="bg-orange-100 text-orange-600 p-2 rounded-lg"><span className="material-symbols-outlined">format_paint</span></div>
                        <div>
                            <p className="font-bold text-sm dark:text-white">دهان شقة كاملة</p>
                            <p className="text-xs text-gray-500">أم درمان</p>
                        </div>
                    </div>
                    <span className="bg-orange-50 text-orange-600 text-xs font-bold px-2 py-1 rounded">قيد التنفيذ</span>
                </div>
            </div>

             {/* Verification Banner */}
             {!user.isVerified && (
                 <div onClick={() => navigate(AppRoute.VERIFICATION)} className="mx-4 mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 text-white shadow-lg cursor-pointer">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-3xl bg-white/20 p-2 rounded-full">verified</span>
                        <div>
                            <h3 className="font-bold text-lg">وثق حسابك الآن</h3>
                            <p className="text-sm opacity-90">احصل على المزيد من الطلبات وضاعف أرباحك.</p>
                        </div>
                    </div>
                 </div>
             )}
        </div>
    );
};

export default CraftsmanDashboard;