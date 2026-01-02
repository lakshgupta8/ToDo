import { createContext } from 'react';

export type DialogType = 'confirm' | 'prompt';

export interface DialogOptions {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    type?: DialogType;
    defaultValue?: string; // For prompt
    placeholder?: string; // For prompt
}

export interface DialogContextType {
    showConfirm: (message: string, options?: Partial<DialogOptions>) => Promise<boolean>;
    showPrompt: (message: string, options?: Partial<DialogOptions>) => Promise<string | null>;
}

export const DialogContext = createContext<DialogContextType | undefined>(undefined);
