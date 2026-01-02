import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { ListPlus } from 'lucide-react';
import AddTask from './AddTask';
import { type Task } from '../types/task';
import TaskItem from './TaskItem';

interface TaskListProps {
    tasks: Task[];
    listId?: string; // If rendering a specific list, providing ID helps with context for new tasks
    title?: string;
    hideAddTask?: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, listId = 'default', title, hideAddTask = false }) => {
    const completedTasks = tasks.filter(t => t.completed);
    const activeTasks = tasks.filter(t => !t.completed);

    return (
        <div className="mx-auto pb-20 w-full max-w-4xl">

            {/* Header */}
            {title && (
                <div className="mb-6">
                    <h1 className="bg-clip-text bg-linear-to-r from-gold-300 to-gold-600 font-bold text-transparent text-3xl">
                        {title}
                    </h1>
                    <p className="mt-1 text-text-secondary text-sm">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
            )}

            {/* Add Task Input */}
            {!hideAddTask && (
                <AddTask listId={listId} />
            )}

            {/* Active Tasks */}
            <div className="space-y-2">
                <AnimatePresence>
                    {activeTasks.map((task) => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </AnimatePresence>

                {activeTasks.length === 0 && completedTasks.length === 0 && (
                    <div className="flex flex-col items-center opacity-50 py-20 text-text-secondary text-center">
                        <div className="flex justify-center items-center bg-bg-secondary mb-4 border-2 border-border-color border-dashed rounded-full w-16 h-16">
                            <ListPlus size={32} />
                        </div>
                        <p>No tasks found. Add one above!</p>
                    </div>
                )}
            </div>

            {/* Completed Tasks Accordion */}
            {completedTasks.length > 0 && (
                <div className="mt-8">
                    <h3 className="mb-4 pb-2 border-border-color border-b font-bold text-text-secondary text-sm uppercase tracking-wider">
                        Completed ({completedTasks.length})
                    </h3>
                    <div className="space-y-1 opacity-75">
                        {completedTasks.map((task) => (
                            <TaskItem key={task.id} task={task} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskList;
