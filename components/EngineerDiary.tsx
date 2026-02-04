
import React, { useState, useEffect } from 'react';
import { DiaryEntry, Language, Theme } from '../types';
import { getEngineeringReview } from '../services/geminiService';
import { TRANSLATIONS } from '../constants';

interface DiaryProps {
  lang: Language;
  theme: Theme;
}

const EngineerDiary: React.FC<DiaryProps> = ({ lang, theme }) => {
  const t = TRANSLATIONS[lang];
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isReviewing, setIsReviewing] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('neura-lab-diary');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const saveEntries = (newEntries: DiaryEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('neura-lab-diary', JSON.stringify(newEntries));
  };

  const addEntry = () => {
    if (!newTitle.trim()) return;
    const entry: DiaryEntry = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString(),
      tags: ['Engineering'],
    };
    saveEntries([entry, ...entries]);
    setIsAdding(false);
    setNewTitle('');
    setNewContent('');
  };

  const handleReview = async (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (!entry) return;
    setIsReviewing(id);
    const feedback = await getEngineeringReview(entry.title, entry.content, lang);
    const updatedEntries = entries.map(e => e.id === id ? { ...e, aiFeedback: feedback } : e);
    saveEntries(updatedEntries);
    setIsReviewing(null);
  };

  const deleteEntry = (id: string) => saveEntries(entries.filter(e => e.id !== id));

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className={`text-3xl font-black uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{t.notebookTitle}</h2>
          <p className={`font-medium text-sm ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>{t.notebookDesc}</p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="bg-pink-600 hover:bg-pink-700 text-white font-black py-3 px-8 rounded-full shadow-lg shadow-pink-600/20 transition-all flex items-center gap-2 text-xs uppercase tracking-widest">
            <span className="text-xl">+</span> {t.newEntry}
          </button>
        )}
      </div>

      {isAdding && (
        <div className={`rounded-2xl p-8 border shadow-2xl animate-slideIn ${theme === 'dark' ? 'bg-zinc-900 border-pink-500/20' : 'bg-white border-slate-200'}`}>
          <h3 className={`text-xs font-black mb-6 uppercase tracking-[0.3em] ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-400'}`}>System Input</h3>
          <div className="space-y-4">
            <input 
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all font-medium ${theme === 'dark' ? 'bg-black border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
              placeholder={lang === 'ru' ? "Название проекта..." : "Project title..."}
            />
            <textarea 
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={5}
              className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all font-medium ${theme === 'dark' ? 'bg-black border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
              placeholder={lang === 'ru' ? "Опиши свои наблюдения..." : "Describe your observations..."}
            />
            <div className="flex gap-4 justify-end pt-2">
              <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-zinc-500 hover:text-pink-600 transition-colors text-[10px] font-black uppercase tracking-widest">{t.cancel}</button>
              <button onClick={addEntry} className="bg-pink-600 hover:bg-pink-700 text-white font-black py-3 px-10 rounded-xl transition-all shadow-lg shadow-pink-600/20 uppercase text-[10px] tracking-widest">{t.save}</button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {entries.length === 0 ? (
          <div className={`text-center py-20 rounded-3xl border-2 border-dashed transition-colors ${theme === 'dark' ? 'bg-zinc-900/40 border-zinc-800' : 'bg-slate-100 border-slate-200'}`}>
            <div className="text-6xl mb-6 opacity-80 animate-bounce">🚀</div>
            <h3 className={`text-xl font-black uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{t.empty}</h3>
            <p className={`text-sm mt-2 ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>{t.emptyDesc}</p>
          </div>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className={`rounded-2xl p-6 border shadow-lg transition-all border-l-4 border-l-pink-600 ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className={`text-lg font-black uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{entry.title}</h4>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1">{entry.date}</p>
                </div>
                <button onClick={() => deleteEntry(entry.id)} className="text-zinc-600 hover:text-red-500 transition-colors">✕</button>
              </div>
              <p className={`text-sm mb-6 whitespace-pre-wrap leading-relaxed ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-600'}`}>{entry.content}</p>
              
              {!entry.aiFeedback && (
                <button 
                  onClick={() => handleReview(entry.id)}
                  disabled={isReviewing === entry.id}
                  className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-colors ${isReviewing === entry.id ? 'text-pink-400' : 'text-pink-600 hover:text-pink-500'}`}
                >
                  {isReviewing === entry.id ? t.reviewing : t.reviewReq}
                </button>
              )}
              
              {entry.aiFeedback && (
                <div className={`p-4 rounded-xl border border-pink-500/20 text-xs italic ${theme === 'dark' ? 'bg-pink-500/5 text-pink-300' : 'bg-pink-50 text-pink-700'}`}>
                  <div className="font-black uppercase tracking-widest text-[9px] mb-2 opacity-50">AI Lead Engineer Review</div>
                  {entry.aiFeedback}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EngineerDiary;
