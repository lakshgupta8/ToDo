import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { type Alert as AlertType } from '../context/AlertContextDefinition';

interface AlertProps {
    alert: AlertType;
    onRemove: (id: string) => void;
}

const Alert: React.FC<AlertProps> = ({ alert, onRemove }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onRemove(alert.id);
        }, alert.duration || 5000);

        return () => clearTimeout(timer);
    }, [alert.id, alert.duration, onRemove]);

    const getIcon = () => {
        switch (alert.type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" />;
            case 'error': return <AlertCircle size={20} className="text-red-500" />;
            case 'warning': return <AlertTriangle size={20} className="text-yellow-500" />;
            case 'info': return <Info size={20} className="text-blue-500" />;
        }
    };

    const getBorderColor = () => {
        switch (alert.type) {
            case 'success': return 'border-green-500/50';
            case 'error': return 'border-red-500/50';
            case 'warning': return 'border-yellow-500/50';
            case 'info': return 'border-blue-500/50';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            layout
            className={`
                flex items-center gap-3 bg-bg-secondary p-4 border-l-4 rounded-lg shadow-xl 
                min-w-[300px] max-w-sm backdrop-blur-md
                ${getBorderColor()}
            `}
        >
            <div className="shrink-0">
                {getIcon()}
            </div>
            <p className="flex-1 font-medium text-text-primary text-sm">
                {alert.message}
            </p>
            <button
                onClick={() => onRemove(alert.id)}
                className="hover:bg-white/10 p-1 rounded-full text-text-secondary hover:text-text-primary transition-colors"
            >
                <X size={16} />
            </button>
        </motion.div>
    );
};

export default Alert;
