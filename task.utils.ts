import { KanbanTask, TaskPriority } from '../components/KanbanBoard/KanbanBoard.types';

export const generateId = (): string => {
  return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createNewTask = (title: string, status: string): KanbanTask => {
  return {
    id: generateId(),
    title,
    status: status as any,
    priority: 'medium',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
};

export const getPriorityColor = (priority: TaskPriority): { bg: string; text: string } => {
  const colors = {
    low: { bg: '#dbeafe', text: '#1e40af' },
    medium: { bg: '#fef3c7', text: '#92400e' },
    high: { bg: '#fed7aa', text: '#9a3412' },
    urgent: { bg: '#fecaca', text: '#991b1b' },
  };
  return colors[priority];
};

export const sortTasksByPriority = (tasks: KanbanTask[]): KanbanTask[] => {
  const priorityOrder: Record<TaskPriority, number> = {
    urgent: 0,
    high: 1,
    medium: 2,
    low: 3,
  };
  
  return [...tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
};