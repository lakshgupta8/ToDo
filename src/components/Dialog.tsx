import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { type DialogOptions } from '../context/DialogContextDefinition';

interface DialogProps {
    isOpen: boolean;
    options: DialogOptions;
    onConfirm: (value?: string) => void;
    onCancel: () => void;
}

const Dialog: React.FC<DialogProps> = ({ isOpen, options, onConfirm, onCancel }) => {
    const [inputValue, setInputValue] = useState(options.defaultValue || '');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && options.type === 'prompt') {
            setInputValue(options.defaultValue || '');
            // Small delay to allow focus after animation start
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen, options]);

    const handleConfirm = () => {
        if (options.type === 'prompt') {
            onConfirm(inputValue);
        } else {
            onConfirm();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleConfirm();
        } else if (e.key === 'Escape') {
            onCancel();
        }
    };

    // Backdrop click handler
    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onCancel();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="z-200 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={handleBackdropClick}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="relative bg-bg-secondary shadow-2xl border border-border-color rounded-xl w-full max-w-md overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center bg-bg-primary px-6 py-4 border-border-color border-b">
                            <h3 className="font-bold text-text-primary text-lg">{options.title}</h3>
                            <button onClick={onCancel} className="text-text-secondary hover:text-text-primary transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            <p className="mb-4 text-text-secondary">{options.message}</p>

                            {options.type === 'prompt' && (
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder={options.placeholder}
                                    className="bg-bg-primary p-3 border border-border-color focus:border-gold-500 rounded-lg focus:outline-hidden w-full text-text-primary"
                                />
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-3 bg-bg-primary px-6 py-4 border-border-color border-t">
                            <button
                                onClick={onCancel}
                                className="hover:bg-white/5 px-4 py-2 rounded-lg font-medium text-text-secondary text-sm transition-colors"
                            >
                                {options.cancelText || 'Cancel'}
                            </button>
                            <button
                                onClick={handleConfirm}
                                className="bg-gold-500 hover:bg-gold-600 px-4 py-2 rounded-lg font-bold text-black text-sm uppercase transition-colors"
                            >
                                {options.confirmText || 'Confirm'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Dialog;
