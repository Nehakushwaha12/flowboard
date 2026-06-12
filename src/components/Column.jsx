import React from 'react'
import { Droppable } from '@hello-pangea/dnd'
import { Plus } from 'lucide-react'
import TaskCard from './TaskCard'

export default function Column({ column, tasks, onAddTask, onEditTask, onDeleteTask }) {
  return (
    <div className={`glass-card flex flex-col w-72 flex-shrink-0 ${column.colorClass}`} style={{ minHeight: '200px', maxHeight: 'calc(100vh - 160px)' }}>
      {/* Column Header */}
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-slate-200">{column.title}</span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{
              background: `${column.accentColor}22`,
              color: column.accentColor,
              border: `1px solid ${column.accentColor}44`,
            }}
          >
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(column.id)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/10 transition-colors"
          title="Add task"
        >
          <Plus size={15} />
        </button>
      </div>

      {/* Tasks area */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto px-3 pb-3 transition-colors rounded-b-2xl ${snapshot.isDraggingOver ? 'drop-target-active' : ''}`}
            style={{ minHeight: '80px' }}
          >
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex flex-col items-center justify-center py-8 text-slate-600">
                <div className="w-8 h-8 rounded-lg border-2 border-dashed border-slate-700 flex items-center justify-center mb-2">
                  <Plus size={14} />
                </div>
                <p className="text-xs">Drop tasks here</p>
              </div>
            )}
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
