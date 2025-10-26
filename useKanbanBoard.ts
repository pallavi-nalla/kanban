import { useState, useCallback } from 'react';
import { KanbanTask, KanbanColumn, TaskStatus } from '../components/KanbanBoard/KanbanBoard.types';
import { createNewTask, generateId } from '../utils/task.utils';
import { defaultColumns } from '../utils/column.utils';

export const useKanbanBoard = (initialTasks: KanbanTask[] = []) => {
  const [tasks, setTasks] = useState<Record<string, KanbanTask>>(() => {
    const tasksMap: Record<string, KanbanTask> = {};
    initialTasks.forEach(task => {
      tasksMap[task.id] = task;
    });
    return tasksMap;
  });

  const [columns, setColumns] = useState<KanbanColumn[]>(() => {
    const initialColumns = defaultColumns.map(column => ({
      ...column,
      taskIds: initialTasks
        .filter(task => task.status === column.id)
        .map(task => task.id)
    }));
    return initialColumns;
  });

  const addTask = useCallback((title: string, status: TaskStatus, taskData?: Partial<KanbanTask>) => {
    const newTask = {
      ...createNewTask(title, status),
      ...taskData,
    };
    
    setTasks(prev => ({ ...prev, [newTask.id]: newTask }));
    setColumns(prev => 
      prev.map(column => 
        column.id === status 
          ? { ...column, taskIds: [...column.taskIds, newTask.id] }
          : column
      )
    );
    
    return newTask;
  }, []);

  const updateTask = useCallback((taskId: string, updates: Partial<KanbanTask>) => {
    setTasks(prev => {
      if (!prev[taskId]) return prev;
      
      return {
        ...prev,
        [taskId]: {
          ...prev[taskId],
          ...updates,
          updatedAt: new Date(),
        },
      };
    });
  }, []);

  const moveTask = useCallback((taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => {
      const task = prev[taskId];
      if (!task || task.status === newStatus) return prev;

      return {
        ...prev,
        [taskId]: {
          ...task,
          status: newStatus,
          updatedAt: new Date(),
        },
      };
    });

    setColumns(prev => {
      let newColumns = [...prev];
      
      // Remove from old column
      newColumns = newColumns.map(column => ({
        ...column,
        taskIds: column.taskIds.filter(id => id !== taskId),
      }));
      
      // Add to new column
      newColumns = newColumns.map(column =>
        column.id === newStatus
          ? { ...column, taskIds: [...column.taskIds, taskId] }
          : column
      );
      
      return newColumns;
    });
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => {
      const newTasks = { ...prev };
      delete newTasks[taskId];
      return newTasks;
    });

    setColumns(prev =>
      prev.map(column => ({
        ...column,
        taskIds: column.taskIds.filter(id => id !== taskId),
      }))
    );
  }, []);

  return {
    tasks,
    columns,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
  };
};