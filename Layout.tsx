
import React from 'react';
import { AppTab, Language, Theme } from '../types';
import { LuchikIcon, TRANSLATIONS } from '../constants';

interface LayoutProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, lang, setLang, theme, setTheme, children }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${theme === 'dark' ? 'bg-black text-zinc-100' : 'bg-slate-50 text-slate-900'}`}>
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b px-6 py-4 transition-all duration-500 ${theme === 'dark' ? 'bg-black/80 border-pink-500/20' : 'bg-white/80 border-slate-200 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-pink-600 p-2 rounded-xl shadow-lg shadow-pink-600/30">
              <LuchikIcon size={32} />
            </div>
            <div onClick={() => setActiveTab(AppTab.HUB)} className="cursor-pointer">
              <h1 className={`text-2xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>NEURA <span className="text-pink-500">LAB</span></h1>
              <p className="text-[10px] text-pink-400 font-mono tracking-[0.2em] uppercase">Cybernetic Education</p>
            </div>
          </div>
          
          <nav className={`flex items-center gap-1 p-1 rounded-2xl border transition-colors duration-500 ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100 border-slate-200 shadow-inner'}`}>
            <button 
              onClick={() => setActiveTab(AppTab.HUB)}
              className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === AppTab.HUB ? 'bg-pink-600 text-white shadow-lg' : theme === 'dark' ? 'text-zinc-500 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Hub
            </button>
            <button 
              onClick={() => setActiveTab(AppTab.SIMULATOR)}
              className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === AppTab.SIMULATOR ? 'bg-pink-600 text-white shadow-lg' : theme === 'dark' ? 'text-zinc-500 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {t.simTitle}
            </button>
            <button 
              onClick={() => setActiveTab(AppTab.DIARY)}
              className={`px-4 md:px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === AppTab.DIARY ? 'bg-pink-600 text-white shadow-lg' : theme === 'dark' ? 'text-zinc-500 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {t.diaryTitle}
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-colors duration-500 ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100 border-slate-200'}`}>
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className={`text-lg transition-transform active:scale-90 ${theme === 'dark' ? 'text-yellow-400' : 'text-pink-600'}`}
                  title="Switch Theme"
                >
                  {theme === 'dark' ? '☀️' : '🌙'}
                </button>
                <div className={`w-[1px] h-3 ${theme === 'dark' ? 'bg-zinc-700' : 'bg-slate-300'}`}></div>
                <button 
                  onClick={() => setLang('en')} 
                  className={`text-xs font-bold px-1 rounded transition-colors ${lang === 'en' ? 'text-pink-500' : theme === 'dark' ? 'text-zinc-600' : 'text-slate-400'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLang('ru')} 
                  className={`text-xs font-bold px-1 rounded transition-colors ${lang === 'ru' ? 'text-pink-500' : theme === 'dark' ? 'text-zinc-600' : 'text-slate-400'}`}
                >
                  RU
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 py-10 max-w-7xl">
        {children}
      </main>

      <footer className={`border-t py-8 px-6 text-center transition-colors duration-500 ${theme === 'dark' ? 'bg-black border-zinc-900 text-zinc-600' : 'bg-white border-slate-100 text-slate-400'}`}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono uppercase tracking-widest">© 2026 Neura Lab | Iterative Design for the Next Generation</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
