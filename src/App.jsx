import React, { useState, useCallback } from 'react'
import { DragDropContext } from '@hello-pangea/dnd'
import { v4 as uuidv4 } from 'uuid'
import Column from './components/Column'
import TaskModal from './components/TaskModal'
import Header from './components/Header'
import { COLUMNS, INITIAL_TASKS } from './data'

// Load from localStorage or use initial data
function loadTasks() {
  try {
    const saved = localStorage.getItem('flowboard-tasks')
    return saved ? JSON.parse(saved) : INITIAL_TASKS
  } catch {
    return INITIAL_TASKS
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem('flowboard-tasks', JSON.stringify(tasks))
  } catch { /* ignore */ }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [activeColumnId, setActiveColumnId] = useState('todo')

  function updateTasks(newTasks) {
    setTasks(newTasks)
    saveTasks(newTasks)
  }

  // Drag & Drop handler
  const onDragEnd = useCallback((result) => {
    const { source, destination } = result
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    const srcCol = source.droppableId
    const destCol = destination.droppableId
    const newTasks = { ...tasks }

    if (srcCol === destCol) {
      // Reorder within same column
      const colTasks = [...newTasks[srcCol]]
      const [moved] = colTasks.splice(source.index, 1)
      colTasks.splice(destination.index, 0, moved)
      newTasks[srcCol] = colTasks
    } else {
      // Move across columns
      const srcTasks = [...newTasks[srcCol]]
      const destTasks = [...newTasks[destCol]]
      const [moved] = srcTasks.splice(source.index, 1)
      destTasks.splice(destination.index, 0, moved)
      newTasks[srcCol] = srcTasks
      newTasks[destCol] = destTasks
    }

    updateTasks(newTasks)
  }, [tasks])

  // Add task
  function handleAddTask(columnId) {
    setEditingTask(null)
    setActiveColumnId(columnId || 'todo')
    setModalOpen(true)
  }

  // Edit task
  function handleEditTask(task) {
    // Find which column this task is in
    const colId = Object.keys(tasks).find(col =>
      tasks[col].some(t => t.id === task.id)
    )
    setEditingTask({ ...task, columnId: colId })
    setModalOpen(true)
  }

  // Delete task
  function handleDeleteTask(taskId) {
    const newTasks = {}
    Object.keys(tasks).forEach(col => {
      newTasks[col] = tasks[col].filter(t => t.id !== taskId)
    })
    updateTasks(newTasks)
  }

  // Save from modal (add or edit)
  function handleSaveTask({ title, description, priority, tags, columnId }) {
    const newTasks = { ...tasks }

    if (editingTask) {
      // Remove from old column first
      Object.keys(newTasks).forEach(col => {
        newTasks[col] = newTasks[col].filter(t => t.id !== editingTask.id)
      })
      // Add updated task to (possibly new) column
      const updatedTask = { ...editingTask, title, description, priority, tags }
      delete updatedTask.columnId
      newTasks[columnId] = [...(newTasks[columnId] || []), updatedTask]
    } else {
      // New task
      const newTask = {
        id: uuidv4(),
        title,
        description,
        priority,
        tags,
        createdAt: new Date().toISOString(),
      }
      newTasks[columnId] = [...(newTasks[columnId] || []), newTask]
    }

    updateTasks(newTasks)
  }

  // Stats
  const totalTasks = Object.values(tasks).flat().length
  const completedTasks = tasks.done?.length || 0

  return (
    <div className="bg-animated min-h-screen flex flex-col">
      <Header
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        onAddTask={() => handleAddTask('todo')}
      />

      {/* Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <main className="flex-1 overflow-x-auto px-6 py-6">
          <div className="flex gap-4 w-max min-w-full">
            {Object.values(COLUMNS).map(column => (
              <Column
                key={column.id}
                column={column}
                tasks={tasks[column.id] || []}
                onAddTask={handleAddTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>
        </main>
      </DragDropContext>

      {/* Footer */}
      <footer className="text-center py-3 text-xs text-slate-700 border-t border-white/[0.04]">
        Built with React.js + Tailwind CSS · FlowBoard by Neha Kushwaha
      </footer>

      {/* Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null) }}
        onSave={handleSaveTask}
        editTask={editingTask}
        defaultColumnId={activeColumnId}
      />
    </div>
  )
}
