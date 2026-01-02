import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Repeat } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { Calendar } from './Calendar';
import { motion, AnimatePresence } from 'framer-motion';
import type { RecurrenceType } from '../types/task';

interface AddTaskProps {
    listId?: string;
    onFocusChange?: (isFocused: boolean) => void;
}

const AddTask: React.FC<AddTaskProps> = ({ listId = 'default', onFocusChange }) => {
    const { addTask } = useTasks();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [isInputFocused, setIsInputFocused] = useState(false);

    // New Task Options State
    const [dueDate, setDueDate] = useState<string>('');
    const [recurrence, setRecurrence] = useState<RecurrenceType>('none');
    const [isImportant, setIsImportant] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);

    // Wrapper for focus state to call prop if provided
    const handleFocusChage = (focused: boolean) => {
        setIsInputFocused(focused);
        if (onFocusChange) onFocusChange(focused);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        addTask(newTaskTitle, listId, {
            important: isImportant,
            dueDate: dueDate || undefined,
            recurrence: recurrence,
        });

        setNewTaskTitle('');
        setIsImportant(false);
        setDueDate('');
        setRecurrence('none');
    };

    return (
        <div className={`
        relative mb-8 rounded-xl bg-bg-secondary border transition-all duration-300
        ${isInputFocused ? 'border-gold-500 shadow-lg shadow-gold-500/10' : 'border-border-color'}
      `}>
            <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3">
                <div onClick={() => { }} className="text-gold-500">
                    <Plus size={24} />
                </div>
                <input
                    type="text"
                    placeholder="Add a task..."
                    className="flex-1 bg-transparent border-none outline-hidden text-text-primary placeholder:text-text-secondary/50"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onFocus={() => handleFocusChage(true)}
                    onBlur={() => {
                        // Delay blur to allow clicking on options if not interacting with calendar
                        if (!showCalendar) {
                            setTimeout(() => handleFocusChage(false), 200);
                        }
                    }}
                />
            </form>

            {/* Quick Actions (visible when focused or has content) */}
            <div className={`
              overflow-visible transition-all duration-300 px-4 bg-bg-secondary/50 rounded-b-xl flex items-center justify-between relative
              ${(isInputFocused || newTaskTitle) ? 'h-10 border-t border-border-color/50 opacity-100' : 'h-0 opacity-0'}
          `}>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setShowCalendar(!showCalendar)}
                            className={`hover:bg-white/5 p-1.5 rounded-md transition-colors ${dueDate ? 'text-gold-500' : 'text-text-secondary hover:text-gold-400'}`}
                        >
                            <CalendarIcon size={16} />
                        </button>
                        <AnimatePresence>
                            {showCalendar && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                    className="top-full left-0 z-50 absolute mt-2"
                                >
                                    <Calendar
                                        mode="single"
                                        selected={dueDate ? new Date(dueDate) : undefined}
                                        onSelect={(date) => {
                                            setDueDate(date ? date.toISOString() : '');
                                            setShowCalendar(false);
                                        }}
                                        className="bg-bg-secondary shadow-2xl border border-border-color rounded-xl"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setRecurrence(prev => prev === 'daily' ? 'none' : 'daily')}
                        className={`hover:bg-white/5 p-1.5 rounded-md transition-colors ${recurrence === 'daily' ? 'text-gold-500' : 'text-text-secondary hover:text-gold-400'}`}
                    >
                        <Repeat size={16} />
                    </button>
                </div>
                <button
                    className="px-3 py-1 font-bold text-gold-500 hover:text-gold-400 text-xs uppercase tracking-wide"
                    onClick={handleSubmit} // Secondary submit button
                    onMouseDown={(e) => e.preventDefault()}
                >
                    Add
                </button>
            </div>
        </div>
    );
};

export default AddTask;
