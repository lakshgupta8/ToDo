import React from 'react';
import { useParams } from 'react-router-dom';
import TaskList from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';

interface TaskPageProps {
    filter: 'all' | 'today' | 'upcoming' | 'completed' | 'important';
}

const TaskPage: React.FC<TaskPageProps> = ({ filter }) => {
    const { getTasksByFilter, lists } = useTasks();
    const { id: listId } = useParams(); // For custom lists if used in generic route

    // Determine effective filter or list ID
    const effectiveFilter = listId || filter;

    const tasks = getTasksByFilter(effectiveFilter);

    // Resolve title
    let title = "All Tasks";
    if (filter === 'today') title = "My Day";
    else if (filter === 'upcoming') title = "Upcoming";
    else if (filter === 'important') title = "Important";
    else if (filter === 'completed') title = "Completed";
    else if (listId) {
        const list = lists.find(l => l.id === listId);
        if (list) title = list.name;
    }

    return (
        <div className="h-full">
            <TaskList
                tasks={tasks}
                listId={listId || 'default'} // If "My Day", should we default to a specific list? usually default.
                title={title}
                hideAddTask={true}
            />
        </div>
    );
};

export default TaskPage;
