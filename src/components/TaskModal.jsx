import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { PRIORITIES, TAGS, COLUMNS } from '../data'

export default function TaskModal({ isOpen, onClose, onSave, editTask, defaultColumnId }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [selectedTags, setSelectedTags] = useState([])
  const [columnId, setColumnId] = useState(defaultColumnId || 'todo')

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title)
      setDescription(editTask.description || '')
      setPriority(editTask.priority)
      setSelectedTags(editTask.tags || [])
      setColumnId(editTask.columnId || defaultColumnId || 'todo')
    } else {
      setTitle('')
      setDescription('')
      setPriority('medium')
      setSelectedTags([])
      setColumnId(defaultColumnId || 'todo')
    }
  }, [editTask, defaultColumnId, isOpen])

  if (!isOpen) return null

  function toggleTag(tag) {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  function handleSave() {
    if (!title.trim()) return
    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      tags: selectedTags,
      columnId,
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-slate-100">
            {editTask ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/10 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Task Title *</label>
          <input
            className="input-glass"
            placeholder="What needs to be done?"
            value={title}
            onChange={e => setTitle(e.target.value)}
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleSave()}
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Description</label>
          <textarea
            className="input-glass resize-none"
            rows={3}
            placeholder="Add more details..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* Column + Priority row */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Column</label>
            <select
              className="input-glass"
              value={columnId}
              onChange={e => setColumnId(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              {Object.values(COLUMNS).map(col => (
                <option key={col.id} value={col.id} style={{ background: '#0f0f1a' }}>
                  {col.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Priority</label>
            <select
              className="input-glass"
              value={priority}
              onChange={e => setPriority(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              {PRIORITIES.map(p => (
                <option key={p} value={p} style={{ background: '#0f0f1a' }}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-400 mb-2">Tags</label>
          <div className="flex flex-wrap gap-2">
            {TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-xs px-2.5 py-1 rounded-lg border transition-all font-medium ${
                  selectedTags.includes(tag)
                    ? 'bg-indigo-500/25 text-indigo-300 border-indigo-500/50'
                    : 'bg-white/5 text-slate-500 border-white/10 hover:border-white/20 hover:text-slate-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={handleSave} className="btn-primary" disabled={!title.trim()}>
            {editTask ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  )
}
