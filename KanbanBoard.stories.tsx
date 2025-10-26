import type { Meta, StoryObj } from '@storybook/react';
import KanbanBoard from './KanbanBoard';
import { KanbanTask } from './KanbanBoard.types';

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof KanbanBoard>;

// Sample tasks for stories
const sampleTasks: KanbanTask[] = [
  {
    id: 'task-1',
    title: 'Design homepage',
    description: 'Create new homepage design with modern UI',
    status: 'todo',
    priority: 'high',
    assignee: 'John Doe',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'task-2',
    title: 'Setup database',
    description: 'Configure PostgreSQL database for new project',
    status: 'todo',
    priority: 'medium',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'task-3',
    title: 'Build API endpoints',
    description: 'Create REST API for user management',
    status: 'in-progress',
    priority: 'urgent',
    assignee: 'Jane Smith',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'task-4',
    title: 'Write documentation',
    description: 'Document the new features for developers',
    status: 'review',
    priority: 'low',
    assignee: 'Bob Johnson',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'task-5',
    title: 'Fix login bug',
    description: 'Resolve issue with user login on mobile',
    status: 'done',
    priority: 'high',
    assignee: 'Alice Brown',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Story 1: Default Board
export const Default: Story = {
  args: {
    initialTasks: sampleTasks,
  },
};

// Story 2: Empty State
export const EmptyState: Story = {
  args: {
    initialTasks: [],
  },
};

// Story 3: Many Tasks
export const WithManyTasks: Story = {
  args: {
    initialTasks: Array.from({ length: 20 }, (_, i) => ({
      id: `task-${i + 1}`,
      title: `Task ${i + 1}: ${['Design', 'Implement', 'Test', 'Review', 'Deploy'][i % 5]} feature`,
      description: `Description for task ${i + 1}`,
      status: ['todo', 'in-progress', 'review', 'done'][i % 4] as any,
      priority: ['low', 'medium', 'high', 'urgent'][i % 4] as any,
      assignee: i % 2 === 0 ? 'John Doe' : 'Jane Smith',
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
  },
};