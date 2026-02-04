
import React, { useState, useEffect, useCallback } from 'react';
import { COMMANDS, MISSIONS, LuchikIcon, TRANSLATIONS } from '../constants';
import { Command, Language, Mission, Theme } from '../types';
import { getMentorAdvice } from '../services/geminiService';

interface SimulatorProps {
  lang: Language;
  theme: Theme;
}

const Simulator: React.FC<SimulatorProps> = ({ lang, theme }) => {
  const t = TRANSLATIONS[lang];
  const [unlockedLevel, setUnlockedLevel] = useState<number>(1);
  const [activeMission, setActiveMission] = useState<Mission>(MISSIONS[0]);
  const [program, setProgram] = useState<Command[]>([]);
  const [robotPos, setRobotPos] = useState({ x: activeMission.startPos.x, y: activeMission.startPos.y, dir: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<string>(t.ready);
  const [mentorHint, setMentorHint] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorGrid, setEditorGrid] = useState<number[][]>([[1,1,1,1,1],[1,3,0,2,1],[1,1,1,1,1]]);
  const [customMissions, setCustomMissions] = useState<Mission[]>([]);
  const [tutorialStep, setTutorialStep] = useState<number | null>(null);
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    // Load progress
    const progress = localStorage.getItem('neura-lab-unlocked');
    if (progress) setUnlockedLevel(parseInt(progress, 10));
    
    // Load local custom missions
    const savedCustom = localStorage.getItem('neura-lab-custom-missions');
    const localCustoms: Mission[] = savedCustom ? JSON.parse(savedCustom) : [];
    
    // Check for shared mission in URL
    const urlParams = new URLSearchParams(window.location.search);
    const missionId = urlParams.get('m');
    const sharedData = urlParams.get('data');

    let missionToSet: Mission | null = null;

    if (missionId) {
      const predefined = MISSIONS.find(m => m.id === Number(missionId));
      if (predefined) missionToSet = predefined;
    } else if (sharedData) {
      try {
        const decoded = JSON.parse(atob(sharedData));
        missionToSet = decoded;
      } catch (e) {
        console.error("Failed to parse shared mission data", e);
      }
    }

    if (missionToSet) {
      setActiveMission(missionToSet);
      if (missionToSet.isCustom && !localCustoms.find(m => m.id === missionToSet!.id)) {
        setCustomMissions([...localCustoms, missionToSet]);
      } else {
        setCustomMissions(localCustoms);
      }
    } else {
      setCustomMissions(localCustoms);
    }

    const tutorialDone = localStorage.getItem('neura-lab-tutorial-done');
    if (!tutorialDone) setTutorialStep(0);
  }, []);

  useEffect(() => {
    setStatus(t.ready);
  }, [lang, t.ready]);

  const resetSimulation = useCallback(() => {
    setRobotPos({ x: activeMission.startPos.x, y: activeMission.startPos.y, dir: 0 });
    setIsRunning(false);
    setStatus(t.ready);
  }, [activeMission, t.ready]);

  useEffect(() => {
    resetSimulation();
  }, [activeMission, resetSimulation]);

  const addCommand = (cmd: Command, atIndex?: number) => {
    if (program.length < 15) {
      const newCmd = { ...cmd, id: Math.random().toString() };
      if (typeof atIndex === 'number') {
        const newProgram = [...program];
        newProgram.splice(atIndex, 0, newCmd);
        setProgram(newProgram);
      } else {
        setProgram([...program, newCmd]);
      }
    }
  };

  const removeCommand = (id: string) => setProgram(program.filter(c => c.id !== id));
  
  const runProgram = async () => {
    if (program.length === 0) return;
    setIsRunning(true);
    setStatus(t.moving);
    let currentPos = { ...activeMission.startPos, dir: 0 };
    for (const cmd of program) {
      await new Promise(r => setTimeout(r, 400));
      
      let nextPos = { ...currentPos };
      switch (cmd.type) {
        case 'FORWARD':
          if (currentPos.dir === 0) nextPos.x += 1;
          else if (currentPos.dir === 1) nextPos.y += 1;
          else if (currentPos.dir === 2) nextPos.x -= 1;
          else if (currentPos.dir === 3) nextPos.y -= 1;
          break;
        case 'LEFT': 
          nextPos.dir = (currentPos.dir + 3) % 4; 
          break;
        case 'RIGHT': 
          nextPos.dir = (currentPos.dir + 1) % 4; 
          break;
      }

      if (nextPos.y < 0 || nextPos.y >= activeMission.grid.length || 
          nextPos.x < 0 || nextPos.x >= activeMission.grid[0].length ||
          activeMission.grid[nextPos.y][nextPos.x] === 1) {
        setStatus(t.hitWall); 
        setIsRunning(false); 
        return;
      }

      currentPos = nextPos;
      setRobotPos({ ...currentPos });

      if (currentPos.x === activeMission.targetPos.x && currentPos.y === activeMission.targetPos.y) {
        setStatus(t.success); 
        setIsRunning(false);
        if (!activeMission.isCustom && activeMission.id === unlockedLevel) {
          const nextLv = unlockedLevel + 1;
          setUnlockedLevel(nextLv);
          localStorage.setItem('neura-lab-unlocked', nextLv.toString());
        }
        return;
      }
    }
    setStatus(t.failed); 
    setIsRunning(false);
  };

  const askMentor = async () => {
    setIsAiLoading(true);
    const advice = await getMentorAdvice(activeMission.title[lang], activeMission.description[lang], program.map(p => p.type), lang);
    setMentorHint(advice);
    setIsAiLoading(false);
  };

  const handleShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    let shareUrl = baseUrl;

    if (activeMission.isCustom) {
      const data = btoa(JSON.stringify(activeMission));
      shareUrl += `?data=${data}`;
    } else {
      shareUrl += `?m=${activeMission.id}`;
    }

    navigator.clipboard.writeText(shareUrl).then(() => {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    });
  };

  const nextTutorialStep = () => {
    if (tutorialStep !== null) {
      if (tutorialStep < t.tutorialSteps.length - 1) setTutorialStep(tutorialStep + 1);
      else { setTutorialStep(null); localStorage.setItem('neura-lab-tutorial-done', 'true'); }
    }
  };

  const handleGridClick = (y: number, x: number) => {
    if (!isEditorOpen) return;
    const newGrid = [...editorGrid];
    const current = newGrid[y][x];
    let next = 0;
    if (current === 0) next = 1;
    else if (current === 1) next = 3;
    else if (current === 3) next = 2;
    else next = 0;
    
    newGrid[y][x] = next;
    setEditorGrid(newGrid);
  };

  const saveCustomMission = () => {
    let start = {x:0, y:0};
    let target = {x:0, y:0};
    editorGrid.forEach((row, y) => row.forEach((val, x) => {
      if (val === 3) start = {x, y};
      if (val === 2) target = {x, y};
    }));

    const newM: Mission = {
      id: Date.now(),
      title: { en: "Custom Level", ru: "Свой уровень" },
      description: { en: "A level created in the editor.", ru: "Уровень, созданный в редакторе." },
      grid: editorGrid,
      startPos: start,
      targetPos: target,
      hint: { en: "You built it, you solve it!", ru: "Ты сам это построил, сам и реши!" },
      isCustom: true
    };

    const updated = [...customMissions, newM];
    setCustomMissions(updated);
    localStorage.setItem('neura-lab-custom-missions', JSON.stringify(updated));
    setIsEditorOpen(false);
    setActiveMission(newM);
  };

  const allVisibleMissions = [...MISSIONS, ...customMissions];

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
      {/* Tutorial Overlay */}
      {tutorialStep !== null && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
           <div className={`p-8 rounded-3xl shadow-2xl max-w-sm w-full border-t-4 border-pink-500 animate-fadeIn ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-white text-slate-900'}`}>
              <div className="flex items-center gap-3 mb-6">
                 <div className="bg-pink-600 p-2 rounded-xl">
                    <LuchikIcon size={32} />
                 </div>
                 <span className="font-black text-pink-500 uppercase tracking-widest text-xs">Step {tutorialStep + 1} / 5</span>
              </div>
              <p className="font-medium mb-8 leading-relaxed text-sm">
                 {t.tutorialSteps[tutorialStep]}
              </p>
              <div className="flex justify-end">
                 <button onClick={nextTutorialStep} className="bg-pink-600 hover:bg-pink-500 text-white font-black py-3 px-8 rounded-xl transition-all shadow-lg shadow-pink-600/20 text-xs uppercase tracking-widest">
                    {tutorialStep === t.tutorialSteps.length - 1 ? t.finish : t.next}
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Map Area */}
      <div className={`lg:col-span-7 rounded-2xl p-6 shadow-xl border flex flex-col transition-colors duration-500 ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200'}`}>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <h2 className={`text-2xl font-black flex items-center gap-2 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              {activeMission.title[lang]}
            </h2>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleShare}
              className={`relative px-3 py-1 text-xs font-bold rounded-lg border transition-all ${theme === 'dark' ? 'border-zinc-700 text-zinc-400 hover:text-white' : 'border-slate-200 text-slate-500 hover:text-slate-900'}`}
            >
              {t.share}
              {showCopied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-pink-600 text-white text-[10px] rounded animate-bounce whitespace-nowrap">
                  {t.linkCopied}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsEditorOpen(!isEditorOpen)}
              className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${isEditorOpen ? 'bg-pink-600 text-white border-pink-600' : theme === 'dark' ? 'border-zinc-700 text-zinc-500 hover:text-white' : 'border-slate-200 text-slate-500 hover:text-slate-900'}`}
            >
              {isEditorOpen ? t.cancel : t.createMission}
            </button>
            <button onClick={() => setTutorialStep(0)} className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${theme === 'dark' ? 'border-zinc-700 text-zinc-500 hover:text-pink-400' : 'border-slate-200 text-slate-400 hover:text-pink-600'}`}>?</button>
            <select 
              className={`border rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 ${theme === 'dark' ? 'bg-black border-zinc-800 text-zinc-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
              onChange={(e) => setActiveMission(allVisibleMissions.find(m => m.id === Number(e.target.value)) || MISSIONS[0])}
              value={activeMission.id}
            >
              <optgroup label="Campaign" className="bg-transparent">
                {MISSIONS.map(m => (
                  <option key={m.id} value={m.id} disabled={m.id > unlockedLevel}>
                    {m.id > unlockedLevel ? `🔒 ${m.title[lang]}` : `${m.id}. ${m.title[lang]}`}
                  </option>
                ))}
              </optgroup>
              {customMissions.length > 0 && (
                <optgroup label="Custom" className="bg-transparent">
                   {customMissions.map(m => (
                    <option key={m.id} value={m.id}>{m.title[lang]}</option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>
        
        <p className={`mb-6 text-sm font-medium ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>{activeMission.description[lang]}</p>
        
        <div className={`flex-grow flex items-center justify-center rounded-xl overflow-hidden relative border min-h-[400px] transition-colors ${theme === 'dark' ? 'bg-black border-zinc-800' : 'bg-slate-100 border-slate-200'}`}>
           {isEditorOpen ? (
            <div className="p-4 flex flex-col items-center">
               <h3 className="text-pink-500 text-xs font-black mb-4 uppercase tracking-[0.2em]">{t.editMode}</h3>
               <div className="grid gap-1 bg-zinc-900/10 p-4 rounded-xl border border-pink-500/20 shadow-inner" 
                    style={{ gridTemplateColumns: `repeat(${editorGrid[0].length}, 40px)` }}>
                 {editorGrid.map((row, y) => row.map((cell, x) => (
                   <div 
                    key={`${x}-${y}`} 
                    onClick={() => handleGridClick(y, x)}
                    className={`w-10 h-10 border border-pink-500/5 cursor-pointer flex items-center justify-center transition-all hover:bg-pink-500/10 ${cell === 1 ? 'bg-zinc-700' : 'bg-transparent'}`}
                   >
                     {cell === 3 && <LuchikIcon size={24} />}
                     {cell === 2 && '🎁'}
                   </div>
                 )))}
               </div>
               <div className="mt-6 flex gap-4">
                  <button onClick={saveCustomMission} className="bg-pink-600 px-6 py-2 rounded-xl text-white font-bold text-xs uppercase tracking-widest transition-transform active:scale-95">{t.saveMission}</button>
               </div>
            </div>
          ) : (
            <>
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${activeMission.grid[0].length}, 1fr)`, width: 'min(90%, 400px)', aspectRatio: `${activeMission.grid[0].length}/${activeMission.grid.length}` }}>
                {activeMission.grid.map((row, y) => row.map((cell, x) => {
                  const isRobot = robotPos.x === x && robotPos.y === y;
                  const isGoal = cell === 2;
                  const isWall = cell === 1;
                  return (
                      <div key={`${x}-${y}`} className={`relative rounded-sm aspect-square flex items-center justify-center transition-all duration-300 ${isWall ? (theme === 'dark' ? 'bg-zinc-800' : 'bg-slate-300 shadow-inner') : (theme === 'dark' ? 'bg-zinc-900/40' : 'bg-white/80')} ${isGoal ? 'ring-2 ring-pink-500/50 bg-pink-500/5' : ''}`}>
                        {isGoal && !isRobot && <div className="animate-pulse text-2xl drop-shadow-md">🎁</div>}
                        {isRobot && <div className="transition-transform duration-300" style={{ transform: `rotate(${(robotPos.dir + 1) * 90}deg)` }}><LuchikIcon size={40} /></div>}
                      </div>
                  );
                }))}
              </div>
              <div className={`absolute bottom-4 left-4 right-4 backdrop-blur-md p-2 rounded-lg border text-center font-mono text-xs uppercase tracking-widest ${theme === 'dark' ? 'bg-zinc-900/90 border-pink-500/20 text-pink-400' : 'bg-white/90 border-pink-500/30 text-pink-600 shadow-sm'}`}>
                {status}
              </div>
            </>
          )}
        </div>
        
        {!isEditorOpen && (
          <div className="flex gap-3 mt-6">
            <button onClick={runProgram} disabled={isRunning || program.length === 0} className="flex-1 bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-pink-600/20 uppercase text-xs tracking-[0.2em]">{isRunning ? t.thinking : t.run}</button>
            <button onClick={resetSimulation} className={`font-black py-4 px-8 rounded-xl transition-all text-xs uppercase tracking-[0.2em] border ${theme === 'dark' ? 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700' : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border-slate-300'}`}>{t.reset}</button>
          </div>
        )}
      </div>

      {/* Toolbar and Script */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className={`rounded-2xl p-6 border shadow-xl transition-colors ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200'}`}>
          <h3 className={`text-[10px] font-black mb-4 tracking-[0.3em] uppercase ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-400'}`}>{t.toolbox}</h3>
          <div className="grid grid-cols-2 gap-2">
            {COMMANDS.map(cmd => (
              <button key={cmd.id} onClick={() => addCommand(cmd)} className={`${cmd.color} text-white text-[10px] font-black p-3 rounded-lg text-left transition-all active:scale-95 border-b-4 uppercase tracking-wider`}>
                {cmd.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl p-6 border shadow-xl flex-grow flex flex-col min-h-[300px] transition-colors ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className={`text-[10px] font-black tracking-[0.3em] uppercase ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-400'}`}>{t.yourScript}</h3>
            <button onClick={() => setProgram([])} className="text-[10px] text-pink-500 hover:text-pink-600 font-black uppercase transition-colors">{t.clearAll}</button>
          </div>
          <div className="flex-grow space-y-2 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
            {program.length === 0 ? (
              <div className={`h-full flex flex-col items-center justify-center italic text-sm py-12 border-2 border-dashed rounded-xl ${theme === 'dark' ? 'border-zinc-800 text-zinc-700' : 'border-slate-100 text-slate-400'}`}>
                <div className="mb-2 text-3xl opacity-30">🧩</div>
                <p className="text-[10px] uppercase tracking-widest font-black opacity-50">{t.dropBlocks}</p>
              </div>
            ) : (
              program.map((cmd, idx) => (
                <div key={cmd.id} className={`${cmd.color} group relative text-white text-[10px] p-3 rounded-lg flex justify-between items-center shadow-sm border-b-4 transition-all animate-slideIn`}>
                  <span className="font-mono opacity-60 mr-2">{idx + 1}.</span>
                  <span className="font-black flex-grow uppercase tracking-widest">{cmd.label[lang]}</span>
                  <button onClick={() => removeCommand(cmd.id)} className="opacity-0 group-hover:opacity-100 bg-black/20 hover:bg-black/40 p-1 rounded transition-opacity">✕</button>
                </div>
              ))
            )}
          </div>
          
          <div className={`mt-4 pt-4 border-t ${theme === 'dark' ? 'border-zinc-800' : 'border-slate-100'}`}>
            <button onClick={askMentor} disabled={isAiLoading} className={`w-full flex items-center justify-center gap-2 p-3 rounded-xl border text-pink-500 text-[10px] font-black transition-all uppercase tracking-widest ${theme === 'dark' ? 'bg-black border-pink-500/20 hover:bg-zinc-950 shadow-inner' : 'bg-pink-50 border-pink-100 hover:bg-pink-100 shadow-sm'}`}>
              {isAiLoading ? t.thinking : t.askMentor}
            </button>
            {mentorHint && (
              <div className={`mt-3 p-3 rounded-lg text-xs font-medium animate-fadeIn ${theme === 'dark' ? 'bg-pink-500/10 border border-pink-500/20 text-pink-200' : 'bg-pink-50 border border-pink-200 text-pink-700'}`}>
                {mentorHint}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
