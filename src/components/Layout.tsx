import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TaskDetailSidebar from './TaskDetailSidebar'; // Import the new sidebar
import { useTheme } from '../hooks/useTheme';
import { Moon, Sun } from 'lucide-react';

const Layout = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="flex bg-bg-primary w-full h-screen overflow-hidden font-sans text-text-primary">
            <Sidebar />

            <main className="relative flex flex-col flex-1 overflow-hidden transition-colors duration-300">
                {/* Theme Toggle */}
                <div className="top-6 right-6 z-40 absolute">
                    <button
                        onClick={toggleTheme}
                        className="bg-bg-secondary hover:bg-gold-500 shadow-md p-2 border border-border-color rounded-full text-gold-500 hover:text-white active:scale-90 transition-all cursor-pointer"
                        title="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>

                <div className="flex-1 p-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gold-500/30">
                    <Outlet />
                </div>

                {/* Detail Sidebar - Renders unconditionally, handles its own presence internally via Context and AnimatePresence */}
                <TaskDetailSidebar />

            </main>
        </div>
    );
};

export default Layout;
