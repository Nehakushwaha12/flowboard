export const COLUMNS = {
  todo: {
    id: 'todo',
    title: 'To Do',
    colorClass: 'col-todo',
    accentColor: '#6366f1',
  },
  inprogress: {
    id: 'inprogress',
    title: 'In Progress',
    colorClass: 'col-inprogress',
    accentColor: '#f59e0b',
  },
  review: {
    id: 'review',
    title: 'In Review',
    colorClass: 'col-review',
    accentColor: '#3b82f6',
  },
  done: {
    id: 'done',
    title: 'Done',
    colorClass: 'col-done',
    accentColor: '#22c55e',
  },
}

export const PRIORITIES = ['high', 'medium', 'low']

export const TAGS = ['Frontend', 'Backend', 'Design', 'Bug', 'Feature', 'Testing', 'DevOps', 'Docs']

export const INITIAL_TASKS = {
  todo: [
    {
      id: 'task-1',
      title: 'Design login page UI',
      description: 'Create a responsive login page with glassmorphism design using Tailwind CSS.',
      priority: 'high',
      tags: ['Frontend', 'Design'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-2',
      title: 'Setup MongoDB connection',
      description: 'Configure mongoose connection with proper error handling and env variables.',
      priority: 'medium',
      tags: ['Backend'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-3',
      title: 'Write unit tests for auth',
      description: 'Cover login, register, and token refresh endpoints.',
      priority: 'low',
      tags: ['Testing'],
      createdAt: new Date().toISOString(),
    },
  ],
  inprogress: [
    {
      id: 'task-4',
      title: 'Build Kanban drag & drop',
      description: 'Implement drag and drop between columns using @hello-pangea/dnd library.',
      priority: 'high',
      tags: ['Frontend', 'Feature'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-5',
      title: 'REST API for tasks',
      description: 'Create CRUD endpoints: GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id',
      priority: 'medium',
      tags: ['Backend'],
      createdAt: new Date().toISOString(),
    },
  ],
  review: [
    {
      id: 'task-6',
      title: 'Dark glassmorphism theme',
      description: 'Apply consistent glass effect with blur, transparency and glow across all components.',
      priority: 'medium',
      tags: ['Design', 'Frontend'],
      createdAt: new Date().toISOString(),
    },
  ],
  done: [
    {
      id: 'task-7',
      title: 'Project setup with Vite',
      description: 'Initialized React + Vite project with Tailwind CSS, ESLint, and folder structure.',
      priority: 'low',
      tags: ['DevOps'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-8',
      title: 'GitHub repository created',
      description: 'Created repo, added README with project overview and setup instructions.',
      priority: 'low',
      tags: ['Docs'],
      createdAt: new Date().toISOString(),
    },
  ],
}
