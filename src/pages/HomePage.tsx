import { useState } from 'react';
import TaskList from '../components/TaskList';
import AddTask from '../components/AddTask';
import { useTasks } from '../hooks/useTasks';
import { Search, Clock, CheckCircle2, List } from 'lucide-react';

const HomePage = () => {
    const { tasks } = useTasks();
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    // Search Logic
    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Stats
    const completeds = tasks.filter(t => t.completed).length;
    const pending = tasks.filter(t => !t.completed).length;

    return (
        <div className="space-y-8 mx-auto max-w-4xl">

            {/* Welcome & Search */}
            <div className="flex md:flex-row flex-col justify-between items-center gap-4">
                <div>
                    <h1 className="font-bold text-3xl">Dashboard</h1>
                    <p className="text-text-secondary">Here's what's happening today.</p>
                </div>

                <div className="group relative w-full md:w-96">
                    <Search className="top-1/2 left-3 absolute text-text-secondary group-focus-within:text-gold-500 transition-colors -translate-y-1/2" size={20} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="bg-bg-secondary py-3 pr-4 pl-10 border border-border-color focus:border-gold-500 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-gold-500 w-full placeholder:text-text-secondary/50 transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                    />
                </div>
            </div>

            {/* Stats Grid */}
            {!searchQuery && (
                <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
                    <div className="flex items-center gap-4 bg-bg-secondary p-4 border border-border-color rounded-xl">
                        <div className="flex justify-center items-center bg-blue-500/10 rounded-full w-12 h-12 text-blue-500">
                            <List size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-2xl">{tasks.length}</p>
                            <p className="text-text-secondary text-xs uppercase">Total Tasks</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-bg-secondary p-4 border border-border-color rounded-xl">
                        <div className="flex justify-center items-center bg-gold-500/10 rounded-full w-12 h-12 text-gold-500">
                            <Clock size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-2xl">{pending}</p>
                            <p className="text-text-secondary text-xs uppercase">Pending</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-bg-secondary p-4 border border-border-color rounded-xl">
                        <div className="flex justify-center items-center bg-green-500/10 rounded-full w-12 h-12 text-green-500">
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-2xl">{completeds}</p>
                            <p className="text-text-secondary text-xs uppercase">Completed</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Search Results or Recent */}
            {/* Search Results or Recent */}
            <div>
                {!searchQuery && (
                    <div className={isSearchFocused ? 'hidden' : 'block'}>
                        <AddTask />
                    </div>
                )}

                <h2 className="mb-4 font-bold text-xl">{searchQuery ? 'Search Results' : 'Recent Tasks'}</h2>
                {searchQuery ? (
                    <TaskList tasks={filteredTasks} title="Search" hideAddTask={true} />
                ) : (
                    <TaskList tasks={tasks.slice(0, 5)} title="" hideAddTask={true} /> // AddTask is now outside
                )}
            </div>

        </div>
    );
};

export default HomePage;
