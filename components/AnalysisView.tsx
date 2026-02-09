
import React from 'react';
import { RoomAnalysis } from '../types';

interface AnalysisViewProps {
  analysis: RoomAnalysis;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis }) => {
  const getClutterColor = (score: number) => {
    if (score <= 3) return 'bg-emerald-100 text-emerald-700';
    if (score <= 6) return 'bg-amber-100 text-amber-700';
    return 'bg-rose-100 text-rose-700';
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'declutter': return '斷捨離';
      case 'organize': return '收納整理';
      case 'aesthetic': return '美學佈置';
      default: return category;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'declutter':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        );
      case 'organize':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        );
      case 'aesthetic':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{analysis.roomType}</h2>
            <p className="text-slate-500 text-sm">自動分析報告已生成</p>
          </div>
          <div className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 ${getClutterColor(analysis.clutterScore)}`}>
            <span>混亂指數：</span>
            <span className="text-lg">{analysis.clutterScore}/10</span>
          </div>
        </div>
        <p className="text-slate-700 leading-relaxed italic border-l-4 border-emerald-500 pl-4 py-1">
          「{analysis.summary}」
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            改善行動計劃
          </h3>
          <div className="space-y-3">
            {analysis.suggestions.map((item, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4 hover:shadow-md transition-shadow">
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  item.category === 'declutter' ? 'bg-rose-50 text-rose-600' :
                  item.category === 'organize' ? 'bg-amber-50 text-amber-600' :
                  'bg-emerald-50 text-emerald-600'
                }`}>
                  {getCategoryIcon(item.category)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      item.category === 'declutter' ? 'bg-rose-100 text-rose-700' :
                      item.category === 'organize' ? 'bg-amber-100 text-amber-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {getCategoryLabel(item.category)}
                    </span>
                    <h4 className="font-semibold text-slate-900 leading-tight">{item.title}</h4>
                  </div>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            建議捐贈清單
          </h3>
          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
            <p className="text-emerald-800 text-sm mb-4">AI 辨識出以下可能不再需要的物品，建議捐贈以騰出空間：</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analysis.donations.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-slate-700 bg-white/60 px-3 py-2 rounded-lg text-sm border border-white">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
            {analysis.donations.length === 0 && (
              <p className="text-slate-500 text-sm italic">目前在此視角中未偵測到具體的捐贈建議物品。</p>
            )}
          </div>

          <div className="mt-6 bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
            <h4 className="font-bold mb-2">今日心理小撇步</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              如果您在過去 12 個月內沒有使用過某件物品，且它沒有帶給您心動的感覺，那麼您可能不再需要它。嘗試「可能箱」技巧：將猶豫不決的物品放入箱中存放 3 個月。如果期間都沒打開，就直接捐了吧！
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
