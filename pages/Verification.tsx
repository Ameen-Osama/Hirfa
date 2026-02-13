import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

const Verification: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col max-w-md mx-auto">
             <div className="p-4 flex items-center bg-white dark:bg-[#111a22] border-b border-gray-100 dark:border-gray-800">
                <button onClick={() => navigate(-1)} className="p-2 rotate-180"><span className="material-symbols-outlined dark:text-white">arrow_back</span></button>
                <h2 className="flex-1 text-center font-bold text-lg dark:text-white pr-10">توثيق الحساب</h2>
            </div>

            <div className="p-6 flex-1 overflow-y-auto pb-24">
                <div className="flex gap-2 mb-8 justify-center">
                    <div className="h-1.5 w-16 bg-primary rounded-full"></div>
                    <div className="h-1.5 w-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    <div className="h-1.5 w-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                </div>

                <div className="text-center mb-8">
                     <div className="inline-block p-4 rounded-full bg-blue-50 dark:bg-blue-900/20 mb-4 border border-blue-100">
                        <span className="material-symbols-outlined text-primary text-4xl">verified</span>
                     </div>
                     <h1 className="text-2xl font-bold dark:text-white mb-2">ضاعف فرصك الوظيفية</h1>
                     <p className="text-gray-500 dark:text-gray-400">أكمل هذه الخطوات لكسب ثقة العملاء</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                             <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">1</span>
                             <h3 className="font-bold text-lg dark:text-white">الهوية الوطنية</h3>
                        </div>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 hover:border-primary transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-gray-400 text-4xl mb-2">add_a_photo</span>
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">التقاط صورة للهوية</span>
                        </div>
                    </div>

                    <div>
                         <div className="flex items-center gap-3 mb-2">
                             <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 flex items-center justify-center font-bold text-sm">2</span>
                             <h3 className="font-bold text-lg dark:text-white">الرخصة المهنية</h3>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex justify-between items-center bg-white dark:bg-[#1a2633]">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary bg-blue-50 p-2 rounded-lg">upload_file</span>
                                <div>
                                    <p className="font-bold text-sm dark:text-white">تحميل المستند</p>
                                    <p className="text-xs text-gray-400">PDF, JPG (Max 5MB)</p>
                                </div>
                            </div>
                            <span className="text-primary text-sm font-bold">تصفح</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-[#111a22] border-t border-gray-100 dark:border-gray-800">
                 <button onClick={() => navigate(AppRoute.VERIFICATION_STATUS)} className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary-dark flex justify-center items-center gap-2">
                    <span>إرسال للمراجعة</span>
                    <span className="material-symbols-outlined rotate-180 text-sm">arrow_back</span>
                </button>
            </div>
        </div>
    );
};

export default Verification;