import React from 'react';
import { KanbanTask } from './KanbanBoard.types';
import { getPriorityColor } from '../../../utils/task.utils';
import { Avatar } from '../../primitives/Avatar';

interface KanbanCardProps {
  task: KanbanTask;
  onDragStart: (e: React.DragEvent, task: KanbanTask) => void;
  onClick?: (task: KanbanTask) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ task, onDragStart, onClick }) => {
  const priorityColors = getPriorityColor(task.priority);

  const handleClick = () => {
    if (onClick) {
      onClick(task);
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onClick={handleClick}
      className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 text-sm flex-1 mr-2 line-clamp-2">
          {task.title}
        </h4>
        <span
          className="text-xs px-2 py-1 rounded font-medium whitespace-nowrap"
          style={{
            backgroundColor: priorityColors.bg,
            color: priorityColors.text,
          }}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {task.assignee && (
        <div className="flex items-center gap-2 mt-3">
          <Avatar name={task.assignee} size="sm" />
          <span className="text-xs text-gray-500">{task.assignee}</span>
        </div>
      )}

      {task.dueDate && (
        <div className="flex items-center gap-1 mt-2">
          <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs text-gray-500">
            {task.dueDate.toLocaleDateString()}
          </span>
        </div>
      )}
    </div>
  );
};