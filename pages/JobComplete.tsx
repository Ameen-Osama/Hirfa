import React from 'react';
import { useNavigate } from 'react-router-dom';

const JobComplete: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 max-w-md mx-auto">
             <div className="sticky top-0 p-4 bg-white/80 backdrop-blur dark:bg-background-dark/80 flex items-center justify-between z-10">
                <button onClick={() => navigate('/home')} className="p-2"><span className="material-symbols-outlined dark:text-white">close</span></button>
                <h2 className="font-bold text-lg dark:text-white">إتمام المهمة</h2>
                <button className="text-sm font-bold text-primary">مساعدة</button>
            </div>

            <div className="flex flex-col items-center py-8 animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-green-500 text-5xl">check_circle</span>
                </div>
                <h1 className="text-2xl font-bold dark:text-white">تم إنجاز المهمة بنجاح! 🎉</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">شكراً لاختيارك خدماتنا</p>
            </div>

            <div className="px-4">
                <div className="bg-white dark:bg-[#1a2633] rounded-2xl p-4 shadow-sm mb-4 border border-gray-100 dark:border-gray-800">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded">مكتملة</span>
                            <h3 className="font-bold text-lg mt-1 dark:text-white">تصليح مكيف الهواء</h3>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><span className="material-symbols-outlined text-xs">location_on</span> الخرطوم، السودان</p>
                        </div>
                        <img src="https://picsum.photos/seed/ac/100/100" className="w-20 h-20 rounded-xl object-cover" alt="Job" />
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1a2633] rounded-2xl p-5 shadow-sm mb-4 border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold mb-4 flex items-center gap-2 dark:text-white">
                        <span className="material-symbols-outlined text-primary">receipt_long</span>
                        تفاصيل الفاتورة
                    </h3>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">السعر المتفق عليه</span>
                            <span className="font-medium dark:text-white">٥٠,٠٠٠ ج.س</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">قطع غيار</span>
                            <span className="font-medium dark:text-white">١٥,٠٠٠ ج.س</span>
                        </div>
                        <div className="border-t border-dashed border-gray-200 dark:border-gray-700 my-2"></div>
                        <div className="flex justify-between items-center">
                            <span className="font-bold dark:text-white">المجموع</span>
                            <span className="text-xl font-bold text-primary">٦٥,٠٠٠ ج.س</span>
                        </div>
                    </div>
                    <button className="w-full mt-4 flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 rounded-xl py-3 text-sm font-bold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                        <span className="material-symbols-outlined">download</span>
                        تحميل الفاتورة (PDF)
                    </button>
                </div>

                <div className="bg-white dark:bg-[#1a2633] rounded-2xl p-5 shadow-sm mb-6 border border-gray-100 dark:border-gray-800">
                    <h3 className="font-bold mb-2 dark:text-white">تقييم الحرفي</h3>
                    <p className="text-xs text-gray-500 mb-4">كيف كانت تجربتك؟</p>
                    <div className="flex justify-center gap-2 mb-4">
                        {[1,2,3,4,5].map(i => (
                            <span key={i} className={`material-symbols-outlined text-4xl cursor-pointer ${i <= 4 ? 'text-amber-400 fill-current' : 'text-gray-300'}`}>star</span>
                        ))}
                    </div>
                    <textarea placeholder="اكتب تعليقك هنا..." className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-primary"></textarea>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 z-40">
                <button onClick={() => navigate('/home')} className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary-dark transition-colors">
                    إنهاء وإغلاق
                </button>
            </div>
        </div>
    );
};

export default JobComplete;