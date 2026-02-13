import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_USER_CRAFTSMAN } from '../constants';
import { editImageWithGemini, generateRepairAdvice } from '../services/geminiService';

const Chat: React.FC = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState<any[]>([
        { id: 1, text: "مرحباً، لقد رأيت الصور التي أرسلتها. المشكلة في الأنابيب تبدو واضحة.", sender: "other", time: "10:30 ص" },
        { id: 2, text: "أهلاً أحمد، ممتاز. كم سيكلف الإصلاح تقريباً شامل قطع الغيار؟", sender: "me", time: "10:32 ص" },
        { id: 3, type: "offer", price: 50000, sender: "other", time: "10:35 ص" }
    ]);
    const [inputText, setInputText] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editPrompt, setEditPrompt] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSend = () => {
        if (!inputText.trim()) return;
        setMessages([...messages, { id: Date.now(), text: inputText, sender: "me", time: "الآن" }]);
        setInputText("");
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result as string;
                // Add image message
                setMessages([...messages, { id: Date.now(), type: 'image', image: base64, sender: "me", time: "الآن" }]);
                // Prompt user to edit
                setSelectedImage(base64.split(',')[1]); // Extract base64 data
                setIsEditing(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGeminiEdit = async () => {
        if (!selectedImage || !editPrompt) return;
        setIsProcessing(true);
        try {
            const editedImageBase64 = await editImageWithGemini(selectedImage, editPrompt);
            const fullBase64 = `data:image/jpeg;base64,${editedImageBase64}`;
            
            setMessages(prev => [
                ...prev,
                { id: Date.now(), text: `تم تعديل الصورة بناءً على طلبك: "${editPrompt}"`, sender: "system", time: "الآن" },
                { id: Date.now() + 1, type: 'image', image: fullBase64, sender: "system", time: "الآن" }
            ]);
            setIsEditing(false);
            setEditPrompt("");
            setSelectedImage(null);
        } catch (error) {
            alert("فشل تعديل الصورة. الرجاء المحاولة مرة أخرى.");
        } finally {
            setIsProcessing(false);
        }
    };
    
    const handleGeminiAnalysis = async () => {
        if(!selectedImage) return;
        setIsProcessing(true);
        try {
             const analysis = await generateRepairAdvice(selectedImage);
             setMessages(prev => [
                ...prev,
                 { id: Date.now(), text: `تحليل الذكاء الاصطناعي: ${analysis}`, sender: "system", time: "الآن" }
             ]);
             setIsEditing(false);
             setSelectedImage(null);
        } catch (error) {
             alert("فشل التحليل");
        } finally {
             setIsProcessing(false);
        }
    }

    return (
        <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark max-w-md mx-auto">
            {/* Header */}
            <header className="flex items-center justify-between bg-white dark:bg-[#1a2632] p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="rotate-180 p-1 hover:bg-gray-100 rounded-full dark:hover:bg-gray-800">
                        <span className="material-symbols-outlined text-gray-900 dark:text-white">arrow_back</span>
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <img src={MOCK_USER_CRAFTSMAN.avatar} className="w-10 h-10 rounded-full border border-gray-200" alt="Avatar" />
                            <div className="absolute bottom-0 left-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <div>
                            <h2 className="text-sm font-bold dark:text-white">{MOCK_USER_CRAFTSMAN.name}</h2>
                            <span className="text-xs text-gray-500">نشط الآن</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                        <span className="material-symbols-outlined dark:text-white">call</span>
                    </button>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                        <span className="material-symbols-outlined dark:text-white">more_vert</span>
                    </button>
                </div>
            </header>

            {/* Negotiation Banner */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 flex justify-between items-center border-b border-blue-100 dark:border-blue-900/30">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary p-2 rounded-full">
                        <span className="material-symbols-outlined">handshake</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold dark:text-white">تفاوض على السعر</p>
                        <p className="text-xs text-gray-500 dark:text-blue-200">يمكنك تقديم عرض سعر مختلف</p>
                    </div>
                </div>
                <button className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg">التفاصيل</button>
            </div>

            {/* Chat Area */}
            <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f0f2f5] dark:bg-[#111621]">
                <div className="flex justify-center mb-4">
                    <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">اليوم</span>
                </div>

                {messages.map((msg) => (
                    <div key={msg.id} className={`flex w-full ${msg.sender === 'me' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : 'justify-start'}`}>
                        {msg.sender === 'system' ? (
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 p-3 rounded-xl max-w-[85%] text-center">
                                {msg.type === 'image' ? (
                                    <img src={msg.image} className="rounded-lg max-h-60 mx-auto" alt="AI Generated" />
                                ) : (
                                    <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium">✨ {msg.text}</p>
                                )}
                            </div>
                        ) : (
                            <div className={`flex flex-col max-w-[80%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                                {msg.type === 'offer' ? (
                                    <div className="bg-white dark:bg-[#1e2936] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 w-64">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-xs font-bold text-primary bg-blue-50 px-2 py-1 rounded">عرض سعر</span>
                                            <span className="material-symbols-outlined text-gray-400">sell</span>
                                        </div>
                                        <p className="text-sm text-gray-500 mb-1">السعر المقترح</p>
                                        <h3 className="text-2xl font-bold dark:text-white mb-3">{msg.price.toLocaleString()} <span className="text-xs font-normal text-gray-400">ج.س</span></h3>
                                        <div className="flex gap-2">
                                            <button onClick={() => navigate('/payment/j1')} className="flex-1 bg-primary text-white text-sm font-bold py-2 rounded-lg">قبول</button>
                                            <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-bold py-2 rounded-lg">تفاوض</button>
                                        </div>
                                    </div>
                                ) : msg.type === 'image' ? (
                                    <div className={`rounded-2xl overflow-hidden border-2 ${msg.sender === 'me' ? 'border-primary/20 rounded-tl-none' : 'border-gray-200 rounded-tr-none'}`}>
                                        <img src={msg.image} className="max-w-[240px] max-h-[300px] object-cover" alt="Uploaded" />
                                    </div>
                                ) : (
                                    <div className={`p-3 rounded-2xl text-sm ${msg.sender === 'me' ? 'bg-primary text-white rounded-tl-none' : 'bg-white dark:bg-[#1e2936] text-gray-900 dark:text-gray-100 rounded-tr-none shadow-sm'}`}>
                                        {msg.text}
                                    </div>
                                )}
                                <span className="text-[10px] text-gray-500 mt-1 px-1">{msg.time}</span>
                            </div>
                        )}
                    </div>
                ))}
            </main>

            {/* AI Image Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-[#1e2936] w-full max-w-sm rounded-2xl p-4 shadow-2xl animate-fade-in-up">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg dark:text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-purple-500">auto_fix</span>
                                مساعد الذكاء الاصطناعي
                            </h3>
                            <button onClick={() => {setIsEditing(false); setSelectedImage(null);}} className="text-gray-400 hover:text-gray-600">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">ماذا تريد أن تفعل بهذه الصورة؟</p>
                        
                        <div className="flex gap-2 mb-4">
                             <button 
                                onClick={handleGeminiAnalysis} 
                                disabled={isProcessing}
                                className="flex-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs font-bold py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
                             >
                                <span className="material-symbols-outlined text-sm">analytics</span>
                                تحليل العطل
                             </button>
                        </div>

                        <textarea
                            value={editPrompt}
                            onChange={(e) => setEditPrompt(e.target.value)}
                            placeholder="مثال: أصلح الأنبوب المكسور، وضح مكان التسريب..."
                            className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm mb-4 min-h-[80px]"
                        ></textarea>
                        
                        <button 
                            onClick={handleGeminiEdit}
                            disabled={isProcessing || !editPrompt}
                            className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 ${isProcessing ? 'bg-gray-400' : 'bg-purple-600 hover:bg-purple-700'}`}
                        >
                            {isProcessing ? 'جاري المعالجة...' : 'تعديل الصورة'}
                            {!isProcessing && <span className="material-symbols-outlined">auto_awesome</span>}
                        </button>
                    </div>
                </div>
            )}

            {/* Input */}
            <footer className="bg-white dark:bg-[#1a2632] p-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-end gap-2">
                    <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full" onClick={() => fileInputRef.current?.click()}>
                        <span className="material-symbols-outlined">add_photo_alternate</span>
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                    />
                    <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2">
                        <input 
                            type="text" 
                            className="w-full bg-transparent outline-none text-sm dark:text-white"
                            placeholder="اكتب رسالة..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                    </div>
                    <button onClick={handleSend} className="p-2 bg-primary text-white rounded-full shadow-md hover:bg-primary-dark">
                        <span className="material-symbols-outlined rotate-180 text-[20px]">send</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default Chat;