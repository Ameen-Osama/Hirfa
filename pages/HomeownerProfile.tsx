import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const HomeownerProfile: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 max-w-md mx-auto">
            <div className="bg-white dark:bg-[#111a22] p-6 pb-8 text-center border-b border-gray-100 dark:border-gray-800">
                <div className="relative inline-block mb-3">
                    <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-700 shadow-md object-cover" alt="User" />
                    <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full border-2 border-white">
                        <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                </div>
                <h1 className="text-xl font-bold dark:text-white">{user.name}</h1>
                <p className="text-sm text-gray-500 flex justify-center items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    {user.location}
                </p>
                <div className="inline-block mt-3 bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold px-3 py-1 rounded-full">
                    عضو منذ 2021
                </div>
            </div>

            <div className="px-4 mt-6">
                <h3 className="font-bold text-lg mb-3 dark:text-white">لوحة التحكم</h3>
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-4 text-white relative overflow-hidden h-32 flex flex-col justify-end">
                        <span className="material-symbols-outlined absolute top-3 left-3 opacity-30 text-4xl">folder_open</span>
                        <p className="font-bold z-10">مشاريعي الحالية</p>
                        <p className="text-xs opacity-80 z-10">2 جارية</p>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl p-4 text-white relative overflow-hidden h-32 flex flex-col justify-end">
                        <span className="material-symbols-outlined absolute top-3 left-3 opacity-30 text-4xl">bookmark</span>
                        <p className="font-bold z-10">المحفوظات</p>
                        <p className="text-xs opacity-80 z-10">14 محفوظ</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#111a22] rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
                     <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg"><span className="material-symbols-outlined text-gray-600 dark:text-gray-300">credit_card</span></div>
                            <span className="font-medium text-sm dark:text-gray-200">طرق الدفع</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 rotate-180">chevron_right</span>
                     </div>
                     <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg"><span className="material-symbols-outlined text-gray-600 dark:text-gray-300">notifications</span></div>
                            <span className="font-medium text-sm dark:text-gray-200">الإشعارات</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 rotate-180">chevron_right</span>
                     </div>
                     <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg"><span className="material-symbols-outlined text-gray-600 dark:text-gray-300">help</span></div>
                            <span className="font-medium text-sm dark:text-gray-200">المساعدة</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 rotate-180">chevron_right</span>
                     </div>
                </div>

                <button 
                    onClick={() => { logout(); navigate('/'); }}
                    className="w-full mt-6 py-3 rounded-xl border border-red-200 text-red-600 font-bold text-sm hover:bg-red-50 transition-colors"
                >
                    تسجيل الخروج
                </button>
            </div>
        </div>
    );
};

export default HomeownerProfile;