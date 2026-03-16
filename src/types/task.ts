export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'review' | 'done';

export interface Task {
  id: string;
    title: string;
      description: string;
        assignee: string;
          priority: Priority;
            status: Status;
              dueDate: string | null;
                createdAt: string;
                  updatedAt: string;
                  }

                  export interface Column {
                    id: Status;
                      title: string;
                        titleJa: string;
                          tasks: Task[];
                          }

                          export interface FilterState {
                            keyword: string;
                              assignee: string;
                                priority: Priority | 'all';
                                }

                                export interface TaskFormData {
                                  title: string;
                                    description: string;
                                      assignee: string;
                                        priority: Priority;
                                          dueDate: string;
                                          }

                                          export interface TaskCardProps {
                                            task: Task;
                                              index: number;
                                                onEdit: (task: Task) => void;
                                                  onDelete: (taskId: string) => void;
                                                  }

                                                  export interface ColumnProps {
                                                    column: Column;
                                                      onEdit: (task: Task) => void;
                                                        onDelete: (taskId: string) => void;
                                                        }

                                                        export interface TaskFormProps {
                                                          initialData?: Task | null;
                                                            defaultStatus?: Status;
                                                              onSubmit: (data: TaskFormData, status: Status) => void;
                                                                onClose: () => void;
                                                                }
