
import React, { useState, useEffect } from 'react';
import { AppTab, Language, Theme } from './types';
import Layout from './components/Layout';
import Simulator from './components/Simulator';
import EngineerDiary from './components/EngineerDiary';
import { LuchikIcon, TRANSLATIONS } from './constants';

const HubView: React.FC<{ lang: Language; theme: Theme; onStartCoding: () => void; onOpenDiary: () => void }> = ({ lang, theme, onStartCoding, onOpenDiary }) => {
  const t = TRANSLATIONS[lang];
  const isDark = theme === 'dark';

  return (
    <div className="flex flex-col items-center justify-center space-y-16 animate-fadeIn py-10">
      <div className="text-center space-y-4 max-w-2xl">
        <div className="inline-block animate-pulse mb-8 relative">
          <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full"></div>
          <LuchikIcon size={140} className="relative z-10" />
        </div>
        <h1 className={`text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {t.hubTitle} <span className="text-pink-600 block md:inline">NEURA LAB</span>
        </h1>
        <p className={`text-lg font-medium tracking-tight ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>
          {t.hubDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        <div 
          onClick={onStartCoding}
          className={`group cursor-pointer rounded-3xl p-10 border transition-all hover:scale-[1.02] shadow-2xl relative overflow-hidden ${isDark ? 'bg-zinc-900 border-zinc-800 hover:border-pink-500/50' : 'bg-white border-slate-200 hover:border-pink-500/50 shadow-slate-200'}`}
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <LuchikIcon size={120} />
          </div>
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-pink-600 group-hover:text-white transition-all border ${isDark ? 'bg-pink-600/10 border-pink-500/20 text-pink-500' : 'bg-pink-50 border-pink-100 text-pink-600'}`}>
            🤖
          </div>
          <h3 className={`text-2xl font-black mb-3 uppercase tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.simTitle}</h3>
          <p className={`mb-8 leading-relaxed font-medium ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>
            {lang === 'ru' ? "Освой основы программирования, управляя Бимкой в увлекательных миссиях." : "Learn visual programming by commanding Bimka to solve missions."}
          </p>
          <div className="text-pink-500 font-black text-xs uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform">
            {t.startCoding}
          </div>
        </div>

        <div 
          onClick={onOpenDiary}
          className={`group cursor-pointer rounded-3xl p-10 border transition-all hover:scale-[1.02] shadow-2xl relative overflow-hidden ${isDark ? 'bg-zinc-900 border-zinc-800 hover:border-pink-500/50' : 'bg-white border-slate-200 hover:border-pink-500/50 shadow-slate-200'}`}
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-5xl">📓</div>
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-slate-900 group-hover:text-white transition-all border ${isDark ? 'bg-zinc-800 border-zinc-700 text-zinc-400' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
            📓
          </div>
          <h3 className={`text-2xl font-black mb-3 uppercase tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.diaryTitle}</h3>
          <p className={`mb-8 leading-relaxed font-medium ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>
            {lang === 'ru' ? "Веди записи своих открытий и получай профессиональные отзывы от ИИ-инженера." : "Write down your logs, track your progress, and get feedback from our Lead Engineer AI."}
          </p>
          <div className={`font-black text-xs uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-2 transition-transform ${isDark ? 'text-zinc-400' : 'text-slate-400'}`}>
            {t.openDiary}
          </div>
        </div>
      </div>

      <div className={`border rounded-3xl p-10 max-w-5xl w-full text-center relative shadow-2xl transition-colors ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200 shadow-slate-100'}`}>
        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 border rounded-full ${isDark ? 'bg-black border-zinc-800' : 'bg-slate-50 border-slate-200'}`}>
           <h4 className="text-pink-500 font-black uppercase tracking-widest text-[10px]">{t.missionTitle}</h4>
        </div>
        <p className={`text-xl font-medium tracking-tight leading-relaxed italic ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
          "{t.missionText}"
        </p>
        <div className={`mt-6 font-black uppercase tracking-widest text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>— Team Neura Lab</div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HUB);
  const [lang, setLang] = useState<Language>('ru');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('neura-lab-theme') as Theme;
    if (savedTheme) setTheme(savedTheme);
  }, []);

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('neura-lab-theme', newTheme);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HUB:
        return <HubView 
          lang={lang}
          theme={theme}
          onStartCoding={() => setActiveTab(AppTab.SIMULATOR)} 
          onOpenDiary={() => setActiveTab(AppTab.DIARY)} 
        />;
      case AppTab.SIMULATOR:
        return <Simulator lang={lang} theme={theme} />;
      case AppTab.DIARY:
        return <EngineerDiary lang={lang} theme={theme} />;
      default:
        return <HubView 
          lang={lang}
          theme={theme}
          onStartCoding={() => setActiveTab(AppTab.SIMULATOR)} 
          onOpenDiary={() => setActiveTab(AppTab.DIARY)} 
        />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      lang={lang} 
      setLang={setLang}
      theme={theme}
      setTheme={handleSetTheme}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-slideIn { animation: slideIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: ${theme === 'dark' ? '#27272a' : '#e2e8f0'};
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #db2777;
        }
        ::selection {
          background-color: #db2777;
          color: white;
        }
      `}</style>
      {renderContent()}
    </Layout>
  );
};

export default App;
