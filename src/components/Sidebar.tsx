import { NavLink } from 'react-router-dom';
import {
    Home,
    Sun,
    CalendarDays,
    CheckCircle2,
    List,
    Plus,
    Settings,
    Star
} from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { useDialog } from '../hooks/useDialog';

const Sidebar = () => {
    const { lists, addList } = useTasks();
    const { showPrompt } = useDialog();

    const navItems = [
        { icon: Home, label: 'Overview', path: '/' },
        { icon: Star, label: 'Important', path: '/important' },
        { icon: Sun, label: 'My Day', path: '/day' },
        { icon: CalendarDays, label: 'Upcoming', path: '/upcoming' },
        { icon: List, label: 'All Tasks', path: '/tasks' },
        { icon: CheckCircle2, label: 'Completed', path: '/completed' },
    ];

    return (
        <aside className="flex flex-col bg-bg-secondary border-border-color border-r w-64 h-full transition-colors duration-300">
            {/* Profile / User Section Placeholder */}
            <div className="flex items-center gap-3 p-6">
                <div className="flex justify-center items-center bg-gold-500 shadow-gold-500/30 shadow-lg rounded-full w-10 h-10 font-bold text-white">
                    U
                </div>
                <div>
                    <h2 className="font-bold text-text-primary text-sm">My Todo</h2>
                    <p className="text-text-secondary text-xs">Premium Edition</p>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
               ${isActive
                                ? 'bg-gold-500/10 text-gold-500 border-l-2 border-gold-500'
                                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}

                <div className="mx-3 my-6 border-border-color/50 border-t" />

                <div className="flex justify-between items-center mb-2 px-3 font-semibold text-text-secondary text-xs uppercase tracking-wider">
                    <span>Lists</span>
                    <button
                        onClick={async () => {
                            const name = await showPrompt("Please enter a name for your new list:", {
                                title: "Create List",
                                placeholder: "e.g. Groceries",
                                confirmText: "Create"
                            });
                            if (name) addList(name);
                        }}
                        className="hover:text-gold-500 transition-colors"
                    >
                        <Plus size={14} />
                    </button>
                </div>

                {/* Custom Lists */}
                <div className="space-y-1 scrollbar-thumb-border-color max-h-[300px] overflow-y-auto scrollbar-thin">
                    {lists.map((list) => (
                        <NavLink
                            key={list.id}
                            to={`/list/${list.id}`} // We might need a generic list route
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                                    ? 'bg-gold-500/10 text-gold-500'
                                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                                }`
                            }
                        >
                            <List size={18} />
                            <span className="truncate">{list.name}</span>
                        </NavLink>
                    ))}
                </div>

                <div className="mt-2 px-3">
                    <NavLink
                        to="/categories"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                                ? 'bg-gold-500/10 text-gold-500'
                                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                            }`
                        }
                    >
                        <Settings size={18} />
                        <span>Manage Lists</span>
                    </NavLink>
                </div>

            </nav>
        </aside>
    );
};

export default Sidebar;
