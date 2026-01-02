import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { AnimatePresence } from 'framer-motion';
import { AlertContext, type Alert as AlertType, type AlertType as Type } from './AlertContextDefinition';
import Alert from '../components/Alert';

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [alerts, setAlerts] = useState<AlertType[]>([]);

    const showAlert = useCallback((message: string, type: Type, duration: number = 5000) => {
        const id = uuidv4();
        setAlerts((prev) => [...prev, { id, message, type, duration }]);
    }, []);

    const removeAlert = useCallback((id: string) => {
        setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, []);

    return (
        <AlertContext.Provider value={{ alerts, showAlert, removeAlert }}>
            {children}

            {/* Alert Container */}
            <div className="right-0 bottom-0 z-100 fixed flex flex-col gap-2 p-6 pointer-events-none">
                <AnimatePresence>
                    {alerts.map((alert) => (
                        <div key={alert.id} className="pointer-events-auto">
                            <Alert alert={alert} onRemove={removeAlert} />
                        </div>
                    ))}
                </AnimatePresence>
            </div>
        </AlertContext.Provider>
    );
};
