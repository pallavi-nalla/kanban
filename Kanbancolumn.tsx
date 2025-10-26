import React from 'react';
import { KanbanColumn as KanbanColumnType, KanbanTask } from './KanbanBoard.types';
import { KanbanCard } from './KanbanCard';

interface KanbanColumnProps {
  column: KanbanColumnType;
  tasks: KanbanTask[];
  onDragStart: (e: React.DragEvent, task: KanbanTask) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onAddTask: (columnId: string) => void;
  onTaskClick?: (task: KanbanTask) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  tasks,
  onDragStart,
  onDragOver,
  onDrop,
  onAddTask,
  onTaskClick,
}) => {
  return (
    <div
      className="bg-gray-50 border border-gray-200 rounded-xl p-4 w-80 min-w-80 flex flex-col"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {/* Column Header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: column.color }}
        />
        <h3 className="font-semibold text-gray-700 flex-1">
          {column.title}
        </h3>
        <span className="bg-white px-2 py-1 rounded-md text-sm text-gray-500 font-medium">
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div className="flex-1 space-y-3 min-h-0 overflow-y-auto">
        {tasks.map(task => (
          <KanbanCard
            key={task.id}
            task={task}
            onDragStart={onDragStart}
            onClick={onTaskClick}
          />
        ))}
        
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">No tasks</p>
          </div>
        )}
      </div>

      {/* Add Task Button */}
      <button
        onClick={() => onAddTask(column.id)}
        className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 rounded-lg bg-transparent text-gray-500 cursor-pointer hover:border-gray-400 hover:text-gray-600 transition-colors font-medium text-sm"
      >
        + Add Task
      </button>
    </div>
  );
};