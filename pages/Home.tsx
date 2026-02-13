import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-20 max-w-md mx-auto">
            {/* Header */}
            <div className="flex items-center p-4 justify-between bg-white dark:bg-[#111a22] sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
                         style={{ backgroundImage: `url("${user?.avatar || 'https://via.placeholder.com/150'}")` }}>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-[#617589] dark:text-[#93a8b9]">مرحباً بعودتك</span>
                        <h2 className="text-lg font-bold leading-tight text-[#111418] dark:text-white">{user?.name || 'زائر'}</h2>
                    </div>
                </div>
                <button className="flex size-10 items-center justify-center rounded-full bg-gray-100 dark:bg-[#25303d] text-[#111418] dark:text-white hover:bg-gray-200 transition-colors relative">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#25303d]"></span>
                </button>
            </div>

            {/* Search */}
            <div className="px-4 py-3 bg-white dark:bg-[#111a22]">
                <div className="flex items-center bg-[#f0f2f4] dark:bg-[#25303d] rounded-xl px-4 py-3 gap-3">
                    <span className="material-symbols-outlined text-gray-400">search</span>
                    <input 
                        type="text" 
                        placeholder="ابحث عن محترف (مثلاً سباك، كهربائي)" 
                        className="bg-transparent border-none outline-none flex-1 text-gray-900 dark:text-white placeholder-gray-500"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="bg-white dark:bg-[#111a22] pb-6 pt-2">
                <div className="flex justify-between items-center px-4 mb-4">
                    <h2 className="text-xl font-bold dark:text-white">التصنيفات</h2>
                    <button className="text-primary text-sm font-semibold">عرض الكل</button>
                </div>
                <div className="grid grid-cols-4 gap-4 px-4">
                    {CATEGORIES.map((cat) => (
                        <div key={cat.id} className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => navigate('/craftsman/c1')}>
                            <div className={`w-full aspect-square ${cat.bg} dark:bg-opacity-10 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform`}>
                                <span className={`material-symbols-outlined ${cat.color} text-3xl`}>{cat.icon}</span>
                            </div>
                            <p className="text-xs font-medium dark:text-gray-300">{cat.name}</p>
                        </div>
                    ))}
                    <div className="flex flex-col items-center gap-2 cursor-pointer group">
                         <div className="w-full aspect-square bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                                <span className="material-symbols-outlined text-gray-500 text-3xl">more_horiz</span>
                        </div>
                         <p className="text-xs font-medium dark:text-gray-300">المزيد</p>
                    </div>
                </div>
            </div>

            {/* Top Rated */}
            <div className="mt-2 bg-white dark:bg-[#111a22] py-6">
                <h2 className="text-xl font-bold px-4 mb-4 dark:text-white">أفضل المحترفين تقييماً</h2>
                <div className="flex overflow-x-auto px-4 gap-4 no-scrollbar pb-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} onClick={() => navigate('/craftsman/c1')} className="min-w-[200px] rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1a2633] shadow-sm cursor-pointer">
                            <div className="h-28 bg-gray-200 relative">
                                <img src={`https://picsum.photos/seed/${i + 10}/400/300`} className="w-full h-full object-cover" alt="Pro" />
                                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full flex items-center gap-1 text-xs font-bold shadow-sm">
                                    <span className="material-symbols-outlined text-amber-500 text-[14px] fill-current">star</span>
                                    4.{8 + (i%2)}
                                </div>
                            </div>
                            <div className="p-3">
                                <div className="flex items-center gap-1 mb-1">
                                    <h3 className="font-bold text-sm dark:text-white">ورشة الخرطوم</h3>
                                    <span className="material-symbols-outlined text-primary text-[14px]">verified</span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">سباكة • 5,000 ج.س/ساعة</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Projects */}
            <div className="mt-2 bg-white dark:bg-[#111a22] py-6 mb-20">
                <h2 className="text-xl font-bold px-4 mb-4 dark:text-white">مشاريع حديثة</h2>
                <div className="px-4 flex flex-col gap-4">
                    <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="h-48 relative">
                             <img src="https://picsum.photos/seed/kitchen/600/400" className="w-full h-full object-cover" alt="Kitchen" />
                             <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur px-3 py-1 rounded-lg">
                                <p className="text-white text-xs font-bold">تجديد مطبخ</p>
                             </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-[#1a2633] flex gap-3">
                            <img src={user?.avatar || 'https://via.placeholder.com/150'} className="w-10 h-10 rounded-full border border-gray-100" alt="Avatar" />
                            <div>
                                <p className="text-sm italic text-gray-700 dark:text-gray-300">"خدمة ممتازة وسرعة في التنفيذ، أنصح بالتعامل معهم."</p>
                                <p className="text-xs text-gray-500 mt-1">— سارة ط، الخرطوم</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;