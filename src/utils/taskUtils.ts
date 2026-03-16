import { Task, FilterState, Priority, Status } from '../types/task';

/**
 * Generate a unique task ID
 */
export const generateId = (): string => {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get the display label for a priority level
 */
export const getPriorityLabel = (priority: Priority): string => {
    const labels: Record<Priority, string> = {
          low: 'Low',
          medium: 'Medium',
          high: 'High',
    };
    return labels[priority];
};

/**
 * Get the Japanese display label for a priority level
 */
export const getPriorityLabelJa = (priority: Priority): string => {
    const labels: Record<Priority, string> = {
          low: '低',
          medium: '中',
          high: '高',
    };
    return labels[priority];
};

/**
 * Get Tailwind CSS color classes for a priority level
 */
export const getPriorityColor = (priority: Priority): string => {
    const colors: Record<Priority, string> = {
          low: 'bg-green-100 text-green-800',
          medium: 'bg-yellow-100 text-yellow-800',
          high: 'bg-red-100 text-red-800',
    };
    return colors[priority];
};

/**
 * Get the display label for a status
 */
export const getStatusLabel = (status: Status): string => {
    const labels: Record<Status, string> = {
          'todo': 'Todo',
          'in-progress': 'In Progress',
          'review': 'Review',
          'done': 'Done',
    };
    return labels[status];
};

/**
 * Filter tasks based on current filter state
 */
export const filterTasks = (tasks: Task[], filters: FilterState): Task[] => {
    return tasks.filter((task) => {
          // Keyword filter: match title or description
                            if (filters.keyword) {
                                    const keyword = filters.keyword.toLowerCase();
                                    const matchesTitle = task.title.toLowerCase().includes(keyword);
                                    const matchesDesc = task.description.toLowerCase().includes(keyword);
                                    if (!matchesTitle && !matchesDesc) return false;
                            }

                            // Assignee filter
                            if (filters.assignee && task.assignee !== filters.assignee) {
                                    return false;
                            }

                            // Priority filter
                            if (filters.priority !== 'all' && task.priority !== filters.priority) {
                                    return false;
                            }

                            return true;
    });
};

/**
 * Get all unique assignees from a list of tasks
 */
export const getUniqueAssignees = (tasks: Task[]): string[] => {
    const assignees = tasks
      .map((t) => t.assignee)
      .filter(Boolean);
    return [...new Set(assignees)].sort();
};

/**
 * Sort tasks by priority (high first)
 */
export const sortByPriority = (tasks: Task[]): Task[] => {
    const order: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
    return [...tasks].sort((a, b) => order[a.priority] - order[b.priority]);
};

/**
 * Check if a task is overdue
 */
export const isOverdue = (task: Task): boolean => {
    if (!task.dueDate || task.status === 'done') return false;
    return new Date(task.dueDate) < new Date();
};
