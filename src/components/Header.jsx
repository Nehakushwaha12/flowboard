import React from 'react'
import { Plus, LayoutDashboard, Github } from 'lucide-react'

export default function Header({ totalTasks, completedTasks, onAddTask }) {
  const percent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
      {/* Logo + brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <LayoutDashboard size={16} color="white" />
        </div>
        <div>
          <h1 className="text-base font-bold text-slate-100 leading-none">FlowBoard</h1>
          <p className="text-xs text-slate-500 mt-0.5">Kanban Task Manager</p>
        </div>
      </div>

      {/* Progress */}
      <div className="hidden md:flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs text-slate-500">Overall Progress</p>
          <p className="text-sm font-semibold text-slate-200">{completedTasks}/{totalTasks} tasks done</p>
        </div>
        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${percent}%`,
              background: 'linear-gradient(90deg, #6366f1, #22c55e)',
            }}
          />
        </div>
        <span className="text-sm font-bold text-indigo-400">{percent}%</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <a
          href="https://github.com/Nehakushwaha12"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/10 transition-colors"
          title="GitHub"
        >
          <Github size={18} />
        </a>
        <button onClick={onAddTask} className="btn-primary flex items-center gap-1.5">
          <Plus size={15} />
          Add Task
        </button>
      </div>
    </header>
  )
}
