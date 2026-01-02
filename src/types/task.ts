export type RecurrenceType = 'none' | 'daily' | 'weekly' | 'monthly';

export interface SubTask {
    id: string;
    title: string;
    completed: boolean;
}

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    important: boolean;
    myDay: boolean; // If true, appears in "My Day"
    dueDate?: string; // ISO Date string
    completedAt?: string; // ISO Date string
    recurrence: RecurrenceType;
    listId: string; // 'default' or custom list UUID
    notes?: string;
    subtasks: SubTask[];
    createdAt: string;
}

export interface TaskList {
    id: string;
    name: string;
    icon?: string; // Lucide icon name placeholder
}

export interface TaskContextType {
    tasks: Task[];
    lists: TaskList[];
    activeTask: Task | null; // For the detail view
    setActiveTask: (task: Task | null) => void;

    // Actions
    addTask: (title: string, listId?: string, extra?: Partial<Task>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    toggleTaskCompletion: (id: string) => void;

    addList: (name: string) => void;
    deleteList: (id: string) => void;

    // Helpers
    // Note: The original code had the filter string literal types in the signature
    getTasksByFilter: (filter: 'all' | 'today' | 'upcoming' | 'completed' | 'important' | string) => Task[];
}
