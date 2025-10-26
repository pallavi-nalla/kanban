import React, { useState } from 'react';
import { KanbanTask, TaskStatus } from './KanbanBoard.types';
import { useKanbanBoard } from '../../../hooks/useKanbanBoard';
import { useDragAndDrop } from '../../../hooks/useDragAndDrop';
import { KanbanColumn } from './KanbanColumn';
import { TaskModal } from './TaskModal';

interface KanbanBoardProps {
  initialTasks?: KanbanTask[];
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ initialTasks = [] }) => {
  const {
    tasks,
    columns,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
  } = useKanbanBoard(initialTasks);

  const {
    handleDragStart,
    handleDragOver,
    handleDrop,
  } = useDragAndDrop();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);
  const [selectedColumn, setSelectedColumn] = useState<TaskStatus>('todo');

  const handleTaskDragStart = (e: React.DragEvent, task: KanbanTask) => {
    handleDragStart(e, { type: 'task', id: task.id, originalColumn: task.status });
  };

  const handleColumnDrop = (e: React.DragEvent, columnId: TaskStatus) => {
    handleDrop(e, columnId, moveTask);
  };

  const handleAddTask = (columnId: TaskStatus) => {
    setSelectedColumn(columnId);
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleTaskClick = (task: KanbanTask) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Partial<KanbanTask>) => {
    if (selectedTask) {
      // Update existing task
      updateTask(selectedTask.id, taskData);
    } else {
      // Create new task
      addTask(taskData.title!, selectedColumn, taskData);
    }
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🎯 Kanban Board
          </h1>
          <p className="text-gray-600">
            Organize your tasks efficiently with drag and drop
          </p>
        </div>

        {/* Board */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          {columns.map(column => {
            const columnTasks = column.taskIds
              .map(taskId => tasks[taskId])
              .filter(Boolean);

            return (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={columnTasks}
                onDragStart={handleTaskDragStart}
                onDragOver={handleDragOver}
                onDrop={(e) => handleColumnDrop(e, column.id)}
                onAddTask={handleAddTask}
                onTaskClick={handleTaskClick}
              />
            );
          })}
        </div>

        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          task={selectedTask}
          onSave={handleSaveTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  );
};

export default KanbanBoard;