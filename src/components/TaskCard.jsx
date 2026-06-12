import React from 'react'
import { Draggable } from '@hello-pangea/dnd'
import { Pencil, Trash2, GripVertical } from 'lucide-react'

export default function TaskCard({ task, index, onEdit, onDelete }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`task-card p-3.5 mb-2.5 group ${snapshot.isDragging ? 'dragging-task shadow-2xl' : ''}`}
        >
          {/* Top row: grip + title + actions */}
          <div className="flex items-start gap-2">
            <div
              {...provided.dragHandleProps}
              className="mt-0.5 text-slate-600 hover:text-slate-400 cursor-grab active:cursor-grabbing flex-shrink-0"
            >
              <GripVertical size={14} />
            </div>

            <p className="flex-1 text-sm font-medium text-slate-200 leading-snug">{task.title}</p>

            {/* Action buttons — visible on hover */}
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1 rounded-md text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
              >
                <Pencil size={13} />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1 rounded-md text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-slate-500 mt-1.5 ml-5 leading-relaxed line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Footer: tags + priority */}
          <div className="flex items-center gap-1.5 mt-2.5 ml-5 flex-wrap">
            {task.tags && task.tags.map(tag => (
              <span key={tag} className="tag-badge">{tag}</span>
            ))}
            <span className={`ml-auto text-xs px-2 py-0.5 rounded-md font-medium priority-${task.priority}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>
        </div>
      )}
    </Draggable>
  )
}
