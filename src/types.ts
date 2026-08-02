export type ViewMode = 'home' | 'interpretation' | 'models' | 'knowledge' | 'tools' | 'practice';

export interface HabitInfo {
  id: number; // 0 for foundational, 1-7 for habits, 8 for habit 8
  number: string;
  name: string;
  englishName: string;
  category: '个人领域的成功' | '公众领域的成功' | '自我提升与复盘' | '思维转维';
  summary: string;
  quote: string;
  corePrinciple: string;
  keyPractices: string[];
  color: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  subtitle: string;
  habitId?: number;
  category: '打卡成就' | '测试精通' | '工具实践' | '大满贯勋章';
  icon: string;
  description: string;
  conditionDescription: string;
  unlockThreshold: number; // e.g. 1 day, 3 days, 7 days, 100% quiz score
  isUnlocked: boolean;
  unlockedAt?: string;
}

export interface CheckinRecord {
  id: string;
  date: string; // YYYY-MM-DD
  habitId: number;
  habitName: string;
  notes: string;
  feelingScore: number; // 1-5
}
