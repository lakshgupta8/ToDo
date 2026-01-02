import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { TaskContext } from './TaskContextDefinition';
import type { Task, TaskList } from '../types/task';

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [lists, setLists] = useState<TaskList[]>(() => {
        const saved = localStorage.getItem('lists');
        return saved ? JSON.parse(saved) : [
            { id: 'default', name: 'Tasks' },
            { id: 'work', name: 'Work' },
            { id: 'personal', name: 'Personal' }
        ];
    });

    const [activeTask, setActiveTask] = useState<Task | null>(null);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('lists', JSON.stringify(lists));
    }, [lists]);

    const addTask = (title: string, listId: string = 'default', extra: Partial<Task> = {}) => {
        const newTask: Task = {
            id: uuidv4(),
            title,
            completed: false,
            important: false,
            myDay: false,
            recurrence: 'none',
            listId,
            subtasks: [],
            createdAt: new Date().toISOString(),
            ...extra,
        };
        setTasks((prev) => [newTask, ...prev]);
    };

    const updateTask = (id: string, updates: Partial<Task>) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
        // Also update active task if it's the one being modified
        if (activeTask && activeTask.id === id) {
            setActiveTask((prev) => (prev ? { ...prev, ...updates } : null));
        }
    };

    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        if (activeTask?.id === id) setActiveTask(null);
    };

    const toggleTaskCompletion = (id: string) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        if (!task.completed) {
            // Mark as completed
            updateTask(id, { completed: true, completedAt: new Date().toISOString() });

            // Handle Recurrence
            if (task.recurrence === 'daily') {
                // Calculate next occurrence based on Due Date (if exists) or Today
                let nextDue = new Date();
                if (task.dueDate) {
                    nextDue = new Date(task.dueDate);
                }
                nextDue.setDate(nextDue.getDate() + 1);

                // Clone task for next occurrence
                const nextTask: Task = {
                    ...task,
                    id: uuidv4(),
                    completed: false,
                    completedAt: undefined,
                    createdAt: new Date().toISOString(),
                    dueDate: nextDue.toISOString(),
                    myDay: false, // Reset myDay for next occurrence? Or keep it? Let's reset.
                };
                // Add next task immediately? Or wait? Microsoft To Do adds it immediately usually.
                // Let's just add it.
                // Using setTimeout to break strict React batching if needed, or purely for consistent async feel
                setTimeout(() => {
                    setTasks(prev => [nextTask, ...prev]);
                }, 0);
            }
        } else {
            // Un-complete
            updateTask(id, { completed: false, completedAt: undefined });
        }
    };

    const addList = (name: string) => {
        setLists((prev) => [...prev, { id: uuidv4(), name }]);
    };

    const deleteList = (id: string) => {
        setLists((prev) => prev.filter((l) => l.id !== id));
        // Optionally delete tasks in that list or move to default
        setTasks(prev => prev.filter(t => t.listId !== id));
    };

    const getTasksByFilter = (filter: string) => {
        const now = new Date();
        const todayStr = now.toISOString().split('T')[0];

        let filteredTasks: Task[] = [];

        switch (filter) {
            case 'all':
                filteredTasks = tasks; // Return all tasks (both active and completed)
                break;
            case 'today':
                filteredTasks = tasks.filter(t => !t.completed && (t.myDay || (t.dueDate && t.dueDate.startsWith(todayStr))));
                break;
            case 'upcoming':
                filteredTasks = tasks.filter(t => !t.completed && t.dueDate && t.dueDate > todayStr);
                break;
            case 'important':
                filteredTasks = tasks.filter(t => !t.completed && t.important);
                break;
            case 'completed':
                filteredTasks = tasks.filter(t => t.completed);
                break;
            default:
                // Assume filter is a listId
                filteredTasks = tasks.filter(t => t.listId === filter && !t.completed);
                break;
        }

        // Sort: Important first, then by creation date (newest first)
        return filteredTasks.sort((a, b) => {
            if (a.important === b.important) {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
            return a.important ? -1 : 1;
        });
    };

    return (
        <TaskContext.Provider value={{
            tasks, lists, activeTask, setActiveTask,
            addTask, updateTask, deleteTask, toggleTaskCompletion,
            addList, deleteList, getTasksByFilter
        }}>
            {children}
        </TaskContext.Provider>
    );
};
