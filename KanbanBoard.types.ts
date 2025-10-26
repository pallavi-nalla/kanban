export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface KanbanColumn {
  id: TaskStatus;
  title: string;
  color: string;
  taskIds: string[];
}

export interface KanbanBoardData {
  tasks: Record<string, KanbanTask>;
  columns: KanbanColumn[];
}

export interface DragItem {
  type: 'task';
  id: string;
  originalColumn: TaskStatus;
}