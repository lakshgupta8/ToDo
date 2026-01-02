import { createContext } from 'react';

export type AlertType = 'success' | 'error' | 'info' | 'warning';

export interface Alert {
    id: string;
    message: string;
    type: AlertType;
    duration?: number;
}

export interface AlertContextType {
    alerts: Alert[];
    showAlert: (message: string, type: AlertType, duration?: number) => void;
    removeAlert: (id: string) => void;
}

export const AlertContext = createContext<AlertContextType | undefined>(undefined);
