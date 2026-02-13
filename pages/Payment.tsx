import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_JOBS } from '../constants';

const Payment: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 max-w-md mx-auto">
            <div className="sticky top-0 p-4 bg-white dark:bg-background-dark flex items-center z-10">
                <button onClick={() => navigate(-1)} className="p-2 rotate-180"><span className="material-symbols-outlined dark:text-white">arrow_back</span></button>
                <h2 className="flex-1 text-center font-bold text-lg dark:text-white mr-8">تأكيد الدفع</h2>
            </div>

            <div className="p-6 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-green-500 text-4xl">check_circle</span>
                </div>
                <h1 className="text-2xl font-bold dark:text-white">تم قبول العرض!</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">يرجى مراجعة التفاصيل وإتمام الدفع</p>
            </div>

            <div className="px-4">
                <div className="bg-white dark:bg-[#1a2633] rounded-xl p-4 shadow-sm flex items-center gap-4 mb-4">
                    <div className="flex-1">
                        <h3 className="font-bold dark:text-white">محمد أحمد</h3>
                        <p className="text-sm text-gray-500">صيانة مكيفات اسبلت</p>
                        <div className="flex items-center gap-1 mt-1 text-amber-500">
                             <span className="material-symbols-outlined text-sm fill-current">star</span>
                             <span className="text-xs font-bold text-gray-700 dark:text-gray-300">4.8</span>
                        </div>
                    </div>
                    <img src="https://picsum.photos/seed/tech/100/100" className="w-16 h-16 rounded-lg object-cover" alt="Tech" />
                </div>

                <div className="bg-white dark:bg-[#1a2633] rounded-xl p-4 shadow-sm space-y-4">
                    <div className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
                        <span className="text-gray-500 flex items-center gap-2"><span className="material-symbols-outlined text-sm">calendar_today</span> التاريخ</span>
                        <span className="font-bold dark:text-white">٢٠ أكتوبر ٢٠٢٣</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
                        <span className="text-gray-500 flex items-center gap-2"><span className="material-symbols-outlined text-sm">schedule</span> الوقت</span>
                        <span className="font-bold dark:text-white">١٠:٠٠ صباحاً</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500 flex items-center gap-2"><span className="material-symbols-outlined text-sm">payments</span> الإجمالي</span>
                        <span className="font-bold text-primary text-lg">١٥,٠٠٠ ج.س</span>
                    </div>
                </div>

                <h3 className="font-bold text-lg mt-6 mb-3 px-1 dark:text-white">طريقة الدفع</h3>
                <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 bg-primary/5 border-2 border-primary rounded-xl cursor-pointer">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">account_balance</span>
                            <div className="flex flex-col">
                                <span className="font-bold dark:text-white">بنكك (بنك الخرطوم)</span>
                                <span className="text-xs text-gray-500">تحويل مباشر</span>
                            </div>
                        </div>
                        <input type="radio" name="pay" defaultChecked className="text-primary focus:ring-primary" />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-white dark:bg-[#1a2633] border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">money_off</span>
                            <div className="flex flex-col">
                                <span className="font-bold dark:text-white">الدفع عند الإستلام</span>
                                <span className="text-xs text-gray-500">نقداً للفني</span>
                            </div>
                        </div>
                        <input type="radio" name="pay" className="text-primary focus:ring-primary" />
                    </label>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-700">
                <button onClick={() => navigate('/job-complete/j1')} className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary-dark transition-colors flex justify-center items-center gap-2">
                    <span>تأكيد الدفع</span>
                    <span className="material-symbols-outlined">check</span>
                </button>
            </div>
        </div>
    );
};

export default Payment;