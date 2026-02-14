
import { Task, TaskStatus } from './taskTypes';

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Submit Expense Report', description: 'Monthly travel expenses for March.', status: 'SUBMITTED', createdBy: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 't2', title: 'Security Audit Prep', description: 'Prepare documents for ISO 27001.', status: 'DRAFT', createdBy: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

const getStoredTasks = (): Task[] => {
  const stored = localStorage.getItem('mock_tasks');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('mock_tasks', JSON.stringify(INITIAL_TASKS));
  return INITIAL_TASKS;
};

export const mockTaskApi = {
  getTasks: async () => {
    await new Promise(r => setTimeout(r, 600));
    return getStoredTasks();
  },
  getTaskById: async (id: string) => {
    await new Promise(r => setTimeout(r, 300));
    const tasks = getStoredTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    return task;
  },
  createTask: async (taskData: Partial<Task>) => {
    await new Promise(r => setTimeout(r, 800));
    const tasks = getStoredTasks();
    const newTask: Task = {
      id: 't-' + Date.now(),
      title: taskData.title || 'Untitled',
      description: taskData.description || '',
      status: 'DRAFT',
      createdBy: '1', // Mock user id
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [newTask, ...tasks];
    localStorage.setItem('mock_tasks', JSON.stringify(updated));
    return newTask;
  },
  updateStatus: async (id: string, status: TaskStatus) => {
    await new Promise(r => setTimeout(r, 500));
    const tasks = getStoredTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Task not found');
    tasks[index] = { ...tasks[index], status, updatedAt: new Date().toISOString() };
    localStorage.setItem('mock_tasks', JSON.stringify(tasks));
    return tasks[index];
  }
};
