
export type Language = 'ru' | 'en';
export type Theme = 'light' | 'dark';

export type CommandType = 'FORWARD' | 'LEFT' | 'RIGHT' | 'GRAB' | 'SCAN';

export interface Command {
  id: string;
  type: CommandType;
  label: { en: string; ru: string };
  color: string;
}

export interface Mission {
  id: number;
  title: { en: string; ru: string };
  description: { en: string; ru: string };
  grid: number[][]; // 0: Empty, 1: Wall, 2: Goal, 3: Robot Start
  startPos: { x: number; y: number };
  targetPos: { x: number; y: number };
  hint: { en: string; ru: string };
  isCustom?: boolean;
}

export interface DiaryEntry {
  id: string;
  title: string;
  date: string;
  content: string;
  tags: string[];
  aiFeedback?: string;
}

export enum AppTab {
  SIMULATOR = 'simulator',
  DIARY = 'diary',
  HUB = 'hub'
}
