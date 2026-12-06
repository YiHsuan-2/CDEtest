import React, { useState } from 'react';
import {
  BookOpen,
  FileWarning,
  LayoutDashboard,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AppView } from '../types/study';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  totalMistakes: number;
  activeChapterCount: number;
  onResetAllProgress: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  totalMistakes,
  activeChapterCount,
  onResetAllProgress,
  mobileOpen,
  onCloseMobile,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const navItems: {
    id: AppView;
    label: string;
    icon: React.ReactNode;
    meta?: string;
  }[] = [
    {
      id: 'overview',
      label: '學習總覽與進度',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
      meta: `${activeChapterCount}/30章`,
    },
    {
      id: 'practice',
      label: '選擇與問答練習',
      icon: <Play className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'mistakes',
      label: '各章錯題解析',
      icon: <FileWarning className="w-4 h-4 shrink-0" />,
      meta: totalMistakes > 0 ? `${totalMistakes}題` : undefined,
    },
  ];

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64 shrink-0">
      <div className="px-6 h-16 flex items-center border-b border-slate-200">
        <button
          type="button"
          onClick={() => {
            onNavigate('overview');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <BookOpen className="w-5 h-5 text-blue-700 shrink-0" />
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            CDE 自主練習
          </span>
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="主導覽選單">
        {navItems.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                {item.icon}
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span
                  className={`text-xs font-mono tabular-nums shrink-0 ${
                    active ? 'text-blue-700' : 'text-slate-400'
                  }`}
                >
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 space-y-3">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-medium hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>重置作答紀錄</span>
          </button>
        ) : (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 space-y-2.5">
            <p className="text-xs font-medium text-rose-800">
              確定清空所有作答進度與錯題紀錄？（題庫保留）
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                  onCloseMobile();
                }}
                className="flex-1 px-2.5 py-1.5 text-xs font-medium text-white bg-rose-600 rounded-md hover:bg-rose-700"
              >
                確定重置
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                取消
              </button>
            </div>
          </div>
        )}
        <p className="text-xs text-slate-500 leading-relaxed px-1">
          所有作答進度與錯題紀錄皆自動儲存於瀏覽器本機資料庫（IndexedDB）。
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex h-screen sticky top-0">{content}</aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
