import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_USER_CRAFTSMAN } from '../constants';

const CraftsmanProfile: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 max-w-md mx-auto">
             {/* Nav */}
             <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-background-dark p-4 border-b border-gray-100 dark:border-gray-800">
                <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rotate-180">
                    <span className="material-symbols-outlined text-gray-900 dark:text-white">arrow_back</span>
                </button>
                <h2 className="flex-1 text-center font-bold text-lg dark:text-white mr-10">ملف الحرفي</h2>
                <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <span className="material-symbols-outlined text-gray-900 dark:text-white">share</span>
                </button>
            </div>

            {/* Header Profile */}
            <div className="bg-white dark:bg-background-dark p-6 flex flex-col items-center border-b border-gray-100 dark:border-gray-800">
                <div className="relative mb-4">
                    <img src={MOCK_USER_CRAFTSMAN.avatar} alt="Profile" className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-lg object-cover" />
                    <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1 border-2 border-white dark:border-background-dark">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                    </div>
                </div>
                <h1 className="text-2xl font-bold dark:text-white mb-1">{MOCK_USER_CRAFTSMAN.name}</h1>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1">
                    <span className="material-symbols-outlined text-primary text-sm">build</span>
                    <span>سباك محترف</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>{MOCK_USER_CRAFTSMAN.location}</span>
                </div>
            </div>

            {/* Stats */}
            <div className="flex gap-4 p-4 overflow-x-auto no-scrollbar bg-white dark:bg-background-dark mt-2">
                {[
                    { label: 'سنوات الخبرة', value: '١٢ سنة' },
                    { label: 'أعمال منجزة', value: '٤٥٠+' },
                    { label: 'التقييم', value: '٤.٩', icon: 'star', iconColor: 'text-amber-500' }
                ].map((stat, idx) => (
                    <div key={idx} className="flex-1 min-w-[100px] bg-gray-50 dark:bg-gray-800 rounded-xl p-4 flex flex-col items-center justify-center gap-1">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</span>
                        <div className="flex items-center gap-1">
                            {stat.icon && <span className={`material-symbols-outlined text-sm ${stat.iconColor} fill-current`}>{stat.icon}</span>}
                            <span className="text-lg font-bold dark:text-white">{stat.value}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Gallery */}
            <div className="bg-white dark:bg-background-dark mt-2 p-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg dark:text-white">معرض الأعمال</h3>
                    <button className="text-primary text-sm font-bold">عرض الكل</button>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="min-w-[160px] flex flex-col gap-2">
                            <img src={`https://picsum.photos/seed/work${i}/300/200`} className="w-full h-32 rounded-xl object-cover shadow-sm" alt="Work" />
                            <span className="text-xs font-medium dark:text-gray-300 pr-1">تجديد حمام</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reviews */}
            <div className="bg-white dark:bg-background-dark mt-2 p-4 mb-20">
                <div className="flex items-center gap-2 mb-4">
                    <h3 className="font-bold text-lg dark:text-white">التقييمات (١٢٤)</h3>
                    <div className="flex items-center text-amber-500 gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full">
                        <span className="material-symbols-outlined text-sm fill-current">star</span>
                        <span className="text-xs font-bold">4.9</span>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-4">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex gap-3">
                                <img src="https://picsum.photos/seed/user1/100/100" className="w-10 h-10 rounded-full" alt="Reviewer" />
                                <div>
                                    <h4 className="font-bold text-sm dark:text-white">سارة إبراهيم</h4>
                                    <span className="text-xs text-gray-500">قبل يومين</span>
                                </div>
                            </div>
                            <div className="flex text-amber-500">
                                {[1,2,3,4,5].map(s => <span key={s} className="material-symbols-outlined text-sm fill-current">star</span>)}
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                            أحمد كان رائعًا! وصل في الموعد المحدد، وأصلح التسرب بسرعة.
                        </p>
                    </div>
                </div>
                <button className="w-full mt-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-bold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    قراءة جميع التقييمات
                </button>
            </div>

            {/* Sticky Action */}
            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-background-dark p-4 border-t border-gray-100 dark:border-gray-800 z-40">
                <div className="flex gap-4 items-center">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 font-medium">يبدأ من</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold dark:text-white">٢٥٠٠</span>
                            <span className="text-xs font-medium text-gray-500">ج.س</span>
                        </div>
                    </div>
                    <button onClick={() => navigate('/chat/c1')} className="flex-1 bg-primary text-white font-bold h-12 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-transform">
                        <span>اطلب تسعيرة</span>
                        <span className="material-symbols-outlined rotate-180 text-[20px]">arrow_back</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CraftsmanProfile;