
import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import AnalysisView from './components/AnalysisView';
import { UploadedImage } from './types';
import { analyzeRoomImage } from './services/geminiService';

const App: React.FC = () => {
  const [activeImage, setActiveImage] = useState<UploadedImage | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show loading state immediately
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = (event.target?.result as string).split(',')[1];
      const url = event.target?.result as string;
      
      const newImage: UploadedImage = {
        id: Date.now().toString(),
        url,
        isLoading: true,
      };
      
      setActiveImage(newImage);

      try {
        const analysis = await analyzeRoomImage(base64);
        setActiveImage(prev => prev ? { ...prev, analysis, isLoading: false } : null);
      } catch (error) {
        console.error("Analysis failed:", error);
        setActiveImage(prev => prev ? { ...prev, isLoading: false } : null);
        alert("分析影像失敗。請嘗試更換另一張照片。");
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const reset = () => {
    setActiveImage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {!activeImage ? (
          <div className="flex flex-col items-center justify-center text-center space-y-8 mt-12 md:mt-24 max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute -inset-1 bg-emerald-500 rounded-full blur opacity-25 animate-pulse"></div>
              <div className="relative bg-white p-6 rounded-full shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                運用 <span className="text-emerald-600">AI 智慧</span><br />打造極簡生活空間
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                上傳任何混亂空間的照片。我們的 AI 將分析雜物狀況、建議收納系統，並協助您決定該保留哪些或是捐贈物品。
              </p>
            </div>

            <div className="w-full max-w-md">
              <button 
                onClick={triggerUpload}
                className="w-full bg-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                上傳房間照片
              </button>
              <p className="mt-4 text-sm text-slate-400">支援格式：JPG, PNG, WEBP</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-12">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-emerald-600 mb-3">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900">專屬計劃</h3>
                <p className="text-slate-500 text-sm mt-2">秒速生成針對不同空間類型的個性化收納策略。</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-emerald-600 mb-3">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900">專家引導</h3>
                <p className="text-slate-500 text-sm mt-2">提供專業建議，協助您區分保留物與捐贈物。</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-emerald-600 mb-3">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-10.429A10.187 10.187 0 005.962 2.13m12.018 21.011A10.187 10.187 0 0118.038 2.13M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900">視覺洞察</h3>
                <p className="text-slate-500 text-sm mt-2">透過 AI 的視角，重新審視並優化您的居家生活品質。</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
              <button 
                onClick={reset}
                className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                分析另一個空間
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={triggerUpload}
                  className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm"
                >
                  更換照片
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <div className="sticky top-24 space-y-4">
                  <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] md:aspect-auto">
                    <img 
                      src={activeImage.url} 
                      alt="Room being analyzed" 
                      className={`w-full h-full object-cover transition-all duration-700 ${activeImage.isLoading ? 'blur-md scale-105' : 'blur-0 scale-100'}`}
                    />
                    {activeImage.isLoading && (
                      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6">
                        <div className="relative w-16 h-16 mb-6">
                          <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
                          <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">正在分析空間...</h3>
                        <p className="text-emerald-100 text-sm text-center animate-pulse">正在掃描雜物模式並尋找收納空間潛力</p>
                      </div>
                    )}
                  </div>
                  
                  {!activeImage.isLoading && activeImage.analysis && (
                    <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-lg mb-2">收納小助手建議</h4>
                      <p className="text-emerald-50 text-sm leading-relaxed mb-4">
                        「您的空間具備極佳的調整潛力。透過專注於垂直收納和明確的功能分區，我們可以顯著降低混亂感。」
                      </p>
                      <button 
                        onClick={() => setIsChatOpen(true)}
                        className="bg-white text-emerald-700 w-full py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors text-sm shadow-sm"
                      >
                        詢問此房間的詳細建議
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                {activeImage.isLoading ? (
                  <div className="space-y-6">
                    <div className="h-24 bg-slate-200 animate-pulse rounded-2xl"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-64 bg-slate-200 animate-pulse rounded-2xl"></div>
                      <div className="h-64 bg-slate-200 animate-pulse rounded-2xl"></div>
                    </div>
                    <div className="h-40 bg-slate-200 animate-pulse rounded-2xl"></div>
                  </div>
                ) : activeImage.analysis ? (
                  <AnalysisView analysis={activeImage.analysis} />
                ) : (
                  <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center">
                    <h3 className="text-xl font-bold text-slate-800">發生了一些錯誤</h3>
                    <p className="text-slate-500 mt-2">我們無法生成分析報告。請嘗試使用其他照片。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Floating Chat Trigger */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:bg-emerald-700 hover:scale-110 transition-all flex items-center justify-center group"
        aria-label="Open Chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">線上諮詢助手</span>
      </button>

      <ChatInterface isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="image/*" 
        className="hidden" 
      />

      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-emerald-600 p-1.5 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-900">斷捨離大師</span>
          </div>
          <p className="text-slate-500 text-sm">由 Gemini AI 驅動，為您提供專業的居家收納建議。</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">隱私權</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">條款</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">聯繫我們</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
