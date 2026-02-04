
import React from 'react';
import { Mission, Command, Language } from './types';

export const COMMANDS: Command[] = [
  { 
    id: 'fwd', 
    type: 'FORWARD', 
    label: { en: 'Move Forward', ru: 'Вперед' }, 
    color: 'bg-pink-600 hover:bg-pink-500 border-pink-400 shadow-[0_4px_0_0_#9d174d]' 
  },
  { 
    id: 'lft', 
    type: 'LEFT', 
    label: { en: 'Turn Left ↺', ru: 'Налево ↺' }, 
    color: 'bg-zinc-800 hover:bg-zinc-700 border-zinc-600 shadow-[0_4px_0_0_#18181b]' 
  },
  { 
    id: 'rgt', 
    type: 'RIGHT', 
    label: { en: 'Turn Right ↻', ru: 'Направо ↻' }, 
    color: 'bg-zinc-800 hover:bg-zinc-700 border-zinc-600 shadow-[0_4px_0_0_#18181b]' 
  },
  { 
    id: 'grb', 
    type: 'GRAB', 
    label: { en: 'Grab Item ✊', ru: 'Взять ✊' }, 
    color: 'bg-fuchsia-700 hover:bg-fuchsia-600 border-fuchsia-500 shadow-[0_4px_0_0_#701a75]' 
  },
  { 
    id: 'scn', 
    type: 'SCAN', 
    label: { en: 'Scan Area 🔍', ru: 'Сканировать 🔍' }, 
    color: 'bg-zinc-950 hover:bg-zinc-900 border-zinc-800 shadow-[0_4px_0_0_#020617]' 
  },
];

const createM = (id: number, titleEn: string, titleRu: string, descEn: string, descRu: string, grid: number[][], start: {x:number, y:number}, target: {x:number, y:number}): Mission => ({
  id,
  title: { en: titleEn, ru: titleRu },
  description: { en: descEn, ru: descRu },
  grid,
  startPos: start,
  targetPos: target,
  hint: { en: "Use logic to find the path!", ru: "Используй логику, чтобы найти путь!" }
});

export const MISSIONS: Mission[] = [
  createM(1, "First Contact", "Первый контакт", "Move straight to the chest.", "Иди прямо к сундуку.", [[1,1,1,1,1],[1,3,0,2,1],[1,1,1,1,1]], {x:1, y:1}, {x:3, y:1}),
  createM(2, "Corner Turn", "Поворот за угол", "Turn right to reach the chest.", "Поверни направо, чтобы добраться до сундука.", [[1,1,1,1,1],[1,3,0,1,1],[1,1,0,2,1],[1,1,1,1,1]], {x:1, y:1}, {x:3, y:2}),
  createM(3, "The Zig", "Зигзаг", "Navigate the S-curve to the treasure.", "Пройди зигзагом к сокровищам.", [[1,1,1,1,1],[1,3,0,1,1],[1,1,0,0,1],[1,1,1,2,1],[1,1,1,1,1]], {x:1, y:1}, {x:3, y:3}),
  ...Array.from({ length: 27 }, (_, i) => {
    const id = i + 4;
    return createM(
      id, 
      `Level ${id}`, `Уровень ${id}`, 
      `Find the chest in maze ${id}.`, `Найди сундук в лабиринте ${id}.`,
      [[1,1,1,1,1,1],[1,3,0,0,0,1],[1,1,1,1,0,1],[1,2,0,0,0,1],[1,1,1,1,1,1]],
      {x:1, y:1}, {x:1, y:3}
    );
  })
];

export const TRANSLATIONS = {
  en: {
    hubTitle: "Welcome to",
    hubDesc: "The ultimate playground for young engineers. Program robots, build worlds, and document your discoveries.",
    startCoding: "Start Programming →",
    openDiary: "Open Notebook →",
    missionTitle: "The Mission",
    missionText: "Our goal is to inspire every child to believe they can do anything.",
    simTitle: "First Code",
    diaryTitle: "Diary",
    toolbox: "TOOLBOX",
    yourScript: "YOUR SCRIPT",
    dropBlocks: "Drop blocks here",
    clearAll: "Clear All",
    askMentor: "ASK MENTOR BIMKA",
    thinking: "Thinking...",
    ready: "Ready to code!",
    moving: "Bimka is moving...",
    hitWall: "Ouch! I hit a wall! 🚧",
    success: "Success! Chest Unlocked! 🏆🎁",
    failed: "Target not reached. Try again!",
    run: "▶ RUN PROGRAM",
    reset: "↺ RESET",
    notebookTitle: "Engineering Notebook",
    notebookDesc: "Document your journey, inventions, and breakthroughs.",
    newEntry: "New Log Entry",
    save: "Save to Notebook",
    cancel: "Cancel",
    empty: "Your notebook is empty.",
    emptyDesc: "Every great engineer starts with a first note.",
    reviewReq: "✨ Request AI Review",
    reviewing: "Reviewing...",
    archive: "Archive",
    missionLocked: "LOCKED",
    createMission: "Editor",
    saveMission: "Save Mission",
    editMode: "Editing Grid",
    setWall: "Wall",
    setStart: "Start",
    setGoal: "Goal",
    setEmpty: "Empty",
    startTutorial: "Tutorial",
    next: "Next",
    finish: "Finish",
    share: "Share",
    linkCopied: "Link copied!",
    tutorialSteps: [
      "Look here for your mission objective and the map.",
      "This is your Toolbox. Drag commands from here.",
      "Drop and arrange your blocks here in the script area.",
      "Ready? Click 'RUN' to execute your sequence!",
      "If you need help, Bimka is always here for you."
    ]
  },
  ru: {
    hubTitle: "Добро пожаловать в",
    hubDesc: "Главная площадка для юных инженеров. Программируй роботов, создавай миры и записывай свои открытия.",
    startCoding: "Начать кодить →",
    openDiary: "Открыть дневник →",
    missionTitle: "Миссия",
    missionText: "Наша цель - вдохновить каждого ребенка поверить, что он может все",
    simTitle: "Первый код",
    diaryTitle: "Дневник",
    toolbox: "ИНСТРУМЕНТЫ",
    yourScript: "ТВОЙ СКРИПТ",
    dropBlocks: "Перетащи блоки сюда",
    clearAll: "Очистить всё",
    askMentor: "СПРОСИТЬ БИМКУ",
    thinking: "Думаю...",
    ready: "Готов к коду!",
    moving: "Бимка в движении...",
    hitWall: "Ой! Я врезался в стену! 🚧",
    success: "Успех! Сундук открыт! 🏆🎁",
    failed: "Цель не достигнута. Попробуй еще раз!",
    run: "▶ ЗАПУСК",
    reset: "↺ СБРОС",
    notebookTitle: "Дневник инженера",
    notebookDesc: "Записывай свой путь, изобретения и прорывы.",
    newEntry: "Новая запись",
    save: "Сохранить в дневник",
    cancel: "Отмена",
    empty: "Твой дневник пуст.",
    emptyDesc: "Каждый великий инженер начинал с первой записи.",
    reviewReq: "✨ Запросить обзор ИИ",
    reviewing: "Проверяю...",
    archive: "В архив",
    missionLocked: "ЗАКРЫТО",
    createMission: "Редактор",
    saveMission: "Сохранить миссию",
    editMode: "Редактирование сетки",
    setWall: "Стена",
    setStart: "Старт",
    setGoal: "Цель",
    setEmpty: "Пусто",
    startTutorial: "Обучение",
    next: "Далее",
    finish: "Завершить",
    share: "Поделиться",
    linkCopied: "Ссылка скопирована!",
    tutorialSteps: [
      "Здесь ты видишь задачу миссии и карту уровня.",
      "Это твои инструменты. Перетаскивай команды отсюда.",
      "Составляй свою программу здесь, меняя порядок блоков.",
      "Готов? Нажми 'ЗАПУСК', чтобы выполнить программу!",
      "Если застрянешь, Бимка всегда даст полезную подсказку."
    ]
  }
};

export const LuchikIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <defs>
      <radialGradient id="arrowGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" style={{ stopColor: '#db2777', stopOpacity: 0.6 }} />
        <stop offset="100%" style={{ stopColor: '#db2777', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    <circle cx="50" cy="15" r="12" fill="url(#arrowGlow)" />
    <path d="M50 2 L58 12 L42 12 Z" fill="#f472b6" className="animate-pulse" />
    <rect x="20" y="30" width="60" height="50" rx="10" fill="#db2777" />
    <rect x="30" y="40" width="15" height="15" rx="4" fill="#fff" />
    <rect x="55" y="40" width="15" height="15" rx="4" fill="#fff" />
    <circle cx="37" cy="47" r="3" fill="#000" />
    <circle cx="62" cy="47" r="3" fill="#000" />
    <rect x="40" y="65" width="20" height="5" rx="2" fill="#fff" />
    <path d="M50 30 L50 22" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
