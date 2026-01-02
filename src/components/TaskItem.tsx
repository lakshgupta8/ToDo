import React from 'react';
import { Check, Star, Repeat, Calendar, Trash2 } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { type Task } from '../types/task';
import { motion } from 'framer-motion';
import { useAlert } from '../hooks/useAlert';
import { useDialog } from '../hooks/useDialog';

interface TaskItemProps {
    task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
    const { toggleTaskCompletion, updateTask, deleteTask, setActiveTask, activeTask } = useTasks();
    const { showAlert } = useAlert();
    const { showConfirm } = useDialog();

    const isSelected = activeTask?.id === task.id;

    const handleToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleTaskCompletion(task.id);
    };

    const handleImportant = (e: React.MouseEvent) => {
        e.stopPropagation();
        updateTask(task.id, { important: !task.important });
    };

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation();
        const confirmed = await showConfirm("Are you sure you want to delete this task?", {
            title: "Delete Task",
            confirmText: "Delete",
            cancelText: "Cancel"
        });

        if (confirmed) {
            deleteTask(task.id);
            showAlert(`Task "${task.title}" deleted`, 'success');
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            whileHover={{ scale: 1.005 }}
            onClick={() => setActiveTask(task)}
            className={`
        group flex items-center gap-3 p-3 rounded-xl border border-transparent
        cursor-pointer transition-all duration-200
        ${isSelected
                    ? 'bg-gold-500/10 border-gold-500/30'
                    : 'bg-bg-secondary hover:bg-white/5 hover:border-gold-500/20 hover:shadow-lg hover:shadow-black/20'
                }
        ${task.completed ? 'opacity-50' : ''}
      `}
        >
            {/* Checkbox */}
            <button
                onClick={handleToggle}
                className={`
          shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
          ${task.completed
                        ? 'bg-gold-500 border-gold-500 text-black'
                        : 'border-text-secondary hover:border-gold-500'
                    }
        `}
            >
                {task.completed && <Check size={14} strokeWidth={3} />}
            </button>

            {/* Content */}
            <div className="flex flex-col flex-1 min-w-0">
                <span
                    className={`text-sm font-medium truncate transition-all duration-300 ${task.completed ? 'text-text-secondary line-through decoration-gold-500/50' : 'text-text-primary'
                        }`}
                >
                    {task.title}
                </span>

                {/* Metadata Row */}
                <div className="flex items-center gap-2 mt-0.5 h-4 text-text-secondary text-xs">
                    {task.myDay && (
                        <span className="flex items-center gap-1 text-gold-400">
                            <div className="bg-gold-400 rounded-full w-1 h-1" />
                            My Day
                        </span>
                    )}
                    {task.recurrence !== 'none' && (
                        <span className="flex items-center gap-1" title={`Repeats ${task.recurrence}`}>
                            <Repeat size={10} />
                        </span>
                    )}
                    {task.dueDate && (
                        <span className="flex items-center gap-1">
                            <Calendar size={10} />
                            {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    )}
                    {task.listId !== 'default' && (
                        <span className="opacity-60 px-1 border border-border-color rounded-sm text-[10px]">
                            List
                        </span>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={handleDelete}
                    className="hover:bg-red-500/10 p-1.5 rounded-md text-text-secondary hover:text-red-500 transition-colors"
                    title="Delete Task"
                >
                    <Trash2 size={16} />
                </button>
                <button
                    onClick={handleImportant}
                    className={`p-1.5 rounded-md transition-colors ${task.important
                        ? 'text-gold-500 hover:bg-gold-500/10'
                        : 'text-text-secondary hover:text-gold-500 hover:bg-gold-500/10'
                        }`}
                    title="Toggle Important"
                >
                    <Star
                        size={18}
                        fill={task.important ? "currentColor" : "none"}
                        className="active:scale-125 transition-transform"
                    />
                </button>
            </div>

            {/* Mobile/Always visible important star if important and not hovered? No, keep clean. */}
            {task.important && <div className="md:hidden text-gold-500"><Star size={14} fill="currentColor" /></div>}

        </motion.div>
    );
};

export default TaskItem;
