import { useEffect, useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useTasks } from '../hooks/useTasks';
import { useAlert } from '../hooks/useAlert';
import { useDialog } from '../hooks/useDialog';
import { X, Star, Calendar as CalendarIcon, RotateCw, Trash2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from './Calendar';
import { format } from 'date-fns';

const TaskDetailSidebar = () => {
    const { activeTask, setActiveTask, updateTask, deleteTask } = useTasks();
    const { showAlert } = useAlert();
    const { showConfirm } = useDialog();
    const [note, setNote] = useState('');
    const [newStepTitle, setNewStepTitle] = useState('');
    const [isAddingStep, setIsAddingStep] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const calendarRef = useRef<HTMLDivElement>(null);

    // Sync note state when task changes
    useEffect(() => {
        if (activeTask) {
            setNote(activeTask.notes || '');
            setNewStepTitle('');
            setIsAddingStep(false);
            setShowCalendar(false);
        }
    }, [activeTask]);

    // Handle click outside to close calendar
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
                setShowCalendar(false);
            }
        };

        if (showCalendar) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showCalendar]);

    const close = () => setActiveTask(null);

    if (!activeTask) return null;

    const handleSaveNote = () => {
        if (activeTask) {
            updateTask(activeTask.id, { notes: note });
            showAlert('Note saved', 'success');
        }
    };

    const addStep = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newStepTitle.trim()) return;

        const newSubtask = {
            id: uuidv4(),
            title: newStepTitle,
            completed: false
        };

        const updatedSubtasks = [...(activeTask.subtasks || []), newSubtask];
        updateTask(activeTask.id, { subtasks: updatedSubtasks });
        setNewStepTitle('');
        // Keep input open for multiple additions
    };

    const toggleSubtask = (subtaskId: string) => {
        if (!activeTask.subtasks) return;
        const updatedSubtasks = activeTask.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        updateTask(activeTask.id, { subtasks: updatedSubtasks });
    };

    const removeSubtask = (subtaskId: string) => {
        if (!activeTask.subtasks) return;
        const updatedSubtasks = activeTask.subtasks.filter(st => st.id !== subtaskId);
        updateTask(activeTask.id, { subtasks: updatedSubtasks });
    };

    const toggleImportant = () => {
        updateTask(activeTask.id, { important: !activeTask.important });
    };

    const deleteActiveTask = async () => {
        const confirmed = await showConfirm("Are you sure you want to delete this task?", {
            title: "Delete Task",
            confirmText: "Delete",
            cancelText: "Cancel"
        });

        if (confirmed) {
            const title = activeTask.title;
            deleteTask(activeTask.id);
            close();
            showAlert(`Task "${title}" deleted`, 'success');
        }
    };

    // Recurrency simple toggle for demo
    const toggleDaily = () => {
        const newRecurrence = activeTask.recurrence === 'daily' ? 'none' : 'daily';
        updateTask(activeTask.id, { recurrence: newRecurrence });
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="right-0 z-50 fixed inset-y-0 flex flex-col bg-bg-secondary shadow-2xl border-border-color border-l w-80"
            >
                {/* Header */}
                <div className="flex justify-between items-center px-6 border-border-color border-b h-16">
                    <span className="font-bold text-text-secondary text-sm uppercase tracking-widest">Details</span>
                    <button onClick={close} className="hover:bg-white/5 p-2 rounded-full text-text-secondary transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6 p-6 overflow-y-auto">

                    {/* Title Section */}
                    <div className="flex items-start gap-4">
                        <button
                            onClick={() => updateTask(activeTask.id, { completed: !activeTask.completed })}
                            className={`mt-1 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${activeTask.completed ? 'bg-gold-500 border-gold-500 text-black' : 'border-text-secondary'
                                }`}
                        >
                            {activeTask.completed && <Plus className="rotate-45" size={16} />}
                        </button>
                        <div className="flex-1">
                            <span className={`text-lg font-bold block ${activeTask.completed && 'line-through text-text-secondary'}`}>
                                {activeTask.title}
                            </span>
                        </div>
                        <button onClick={toggleImportant} className={`mt-1 ${activeTask.important ? 'text-gold-500' : 'text-text-secondary hover:text-gold-500'}`}>
                            <Star size={20} fill={activeTask.important ? "currentColor" : "none"} />
                        </button>
                    </div>

                    {/* Actions List */}
                    <div className="bg-bg-primary border border-border-color rounded-xl">

                        {/* Subtasks List */}
                        {activeTask.subtasks && activeTask.subtasks.length > 0 && (
                            <div className="border-border-color/50 border-b">
                                {activeTask.subtasks.map(st => (
                                    <div key={st.id} className="group flex items-center gap-3 hover:bg-white/5 px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={st.completed}
                                            onChange={() => toggleSubtask(st.id)}
                                            className="rounded-full w-4 h-4 accent-gold-500 cursor-pointer"
                                        />
                                        <span className={`flex-1 text-sm ${st.completed ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                                            {st.title}
                                        </span>
                                        <button onClick={() => removeSubtask(st.id)} className="opacity-0 group-hover:opacity-100 text-text-secondary hover:text-red-500 transition-opacity">
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Add Step Input or Button */}
                        {isAddingStep ? (
                            <form onSubmit={addStep} className="flex items-center gap-3 px-4 py-3 border-border-color/50 border-b w-full">
                                <div className="text-text-secondary">
                                    <Plus size={18} />
                                </div>
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Next step"
                                    className="flex-1 bg-transparent outline-hidden text-text-primary placeholder:text-text-secondary text-sm"
                                    value={newStepTitle}
                                    onChange={(e) => setNewStepTitle(e.target.value)}
                                    onBlur={() => !newStepTitle && setIsAddingStep(false)}
                                />
                            </form>
                        ) : (
                            <button
                                onClick={() => setIsAddingStep(true)}
                                className="flex items-center gap-3 hover:bg-white/5 px-4 py-3 border-border-color/50 border-b w-full font-medium text-text-secondary hover:text-text-primary text-sm transition-colors"
                            >
                                <Plus size={18} />
                                <span>Add Step</span>
                            </button>
                        )}



                        {/* Due Date Picker */}
                        <div className="relative border-border-color/50 border-b w-full" ref={calendarRef}>
                            <button
                                onClick={() => setShowCalendar(!showCalendar)}
                                className="flex items-center gap-3 hover:bg-white/5 px-4 py-3 w-full font-medium text-text-secondary hover:text-text-primary text-sm transition-colors"
                            >
                                <CalendarIcon size={18} className={activeTask.dueDate ? "text-gold-500" : ""} />
                                <span className={activeTask.dueDate ? "text-gold-500" : ""}>
                                    {activeTask.dueDate ? format(new Date(activeTask.dueDate), 'PPP') : "Add Due Date"}
                                </span>
                            </button>

                            <AnimatePresence>
                                {showCalendar && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="right-0 left-0 z-50 absolute mt-2 px-4"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={activeTask.dueDate ? new Date(activeTask.dueDate) : undefined}
                                            onSelect={(date) => {
                                                updateTask(activeTask.id, { dueDate: date ? date.toISOString() : undefined });
                                                setShowCalendar(false);
                                            }}
                                            className="w-full"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <button
                            onClick={toggleDaily}
                            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-sm font-medium ${activeTask.recurrence === 'daily' ? 'text-gold-500' : 'text-text-secondary hover:text-text-primary'}`}
                        >
                            <RotateCw size={18} />
                            <span>{activeTask.recurrence === 'daily' ? 'Repeats Daily' : 'Repeat'}</span>
                        </button>
                    </div>

                    {/* Notes */}
                    <div className="flex flex-col gap-2">
                        <label className="font-bold text-text-secondary text-xs uppercase">Notes</label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            // onBlur={handleBlurNote} // Removed onBlur as requested, replaced with button
                            placeholder="Add some details..."
                            className="bg-bg-primary p-3 border border-border-color focus:border-gold-500 rounded-lg focus:outline-hidden w-full h-32 placeholder:text-text-secondary/50 text-sm resize-none"
                        />
                        <button
                            onClick={handleSaveNote}
                            className="self-end bg-gold-500 hover:bg-gold-600 px-4 py-2 rounded-lg font-bold text-black text-xs uppercase transition-colors"
                        >
                            Save Note
                        </button>
                    </div>

                </div>

                {/* Footer */}
                <div className="flex justify-between items-center p-4 border-border-color border-t text-text-secondary text-xs">
                    <span>Created {new Date(activeTask.createdAt).toLocaleDateString()}</span>
                    <button onClick={deleteActiveTask} className="hover:bg-red-500/10 p-2 rounded-lg hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                    </button>
                </div>

            </motion.div>
        </AnimatePresence>
    );
};

export default TaskDetailSidebar;
