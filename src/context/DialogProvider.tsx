import React, { useState, useCallback, useRef } from 'react';
import { DialogContext, type DialogOptions } from './DialogContextDefinition';
import Dialog from '../components/Dialog';

export const DialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [options, setOptions] = useState<DialogOptions>({ title: '', message: '' });

    // Refs to hold the resolve functions for the current promise
    const resolveRef = useRef<((value: boolean | string | null) => void) | null>(null);

    const showConfirm = useCallback((message: string, opts?: Partial<DialogOptions>) => {
        return new Promise<boolean>((resolve) => {
            setOptions({
                title: 'Confirm',
                message,
                confirmText: 'Confirm',
                cancelText: 'Cancel',
                type: 'confirm',
                ...opts,
            });
            resolveRef.current = resolve as (value: boolean | string | null) => void;
            setIsOpen(true);
        });
    }, []);

    const showPrompt = useCallback((message: string, opts?: Partial<DialogOptions>) => {
        return new Promise<string | null>((resolve) => {
            setOptions({
                title: 'Input Required',
                message,
                confirmText: 'Submit',
                cancelText: 'Cancel',
                type: 'prompt',
                ...opts,
            });
            resolveRef.current = resolve as (value: boolean | string | null) => void;
            setIsOpen(true);
        });
    }, []);

    const handleConfirm = (value?: string) => {
        setIsOpen(false);
        if (resolveRef.current) {
            if (options.type === 'prompt') {
                resolveRef.current(value || '');
            } else {
                resolveRef.current(true);
            }
            resolveRef.current = null;
        }
    };

    const handleCancel = () => {
        setIsOpen(false);
        if (resolveRef.current) {
            if (options.type === 'prompt') {
                resolveRef.current(null);
            } else {
                resolveRef.current(false);
            }
            resolveRef.current = null;
        }
    };

    return (
        <DialogContext.Provider value={{ showConfirm, showPrompt }}>
            {children}
            <Dialog
                isOpen={isOpen}
                options={options}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </DialogContext.Provider>
    );
};
