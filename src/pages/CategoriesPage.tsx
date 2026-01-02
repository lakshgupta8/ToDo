import { useTasks } from '../hooks/useTasks';
import { useAlert } from '../hooks/useAlert';
import { useDialog } from '../hooks/useDialog';
import { Plus, Trash2, List } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoriesPage = () => {
    const { lists, addList, deleteList } = useTasks();
    const { showAlert } = useAlert();
    const { showConfirm, showPrompt } = useDialog();
    const handleCreate = async () => {
        const name = await showPrompt('Enter the name for your new list:', {
            title: 'Create New List',
            confirmText: 'Create',
            placeholder: 'List Name'
        });

        if (name && name.trim()) {
            addList(name);
            showAlert('List created successfully!', 'success');
        }
    };

    return (
        <div className="mx-auto max-w-4xl">
            <h1 className="mb-8 font-bold text-3xl">My Lists</h1>

            <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {/* Add New Card */}
                <div
                    onClick={handleCreate}
                    className="group flex flex-col justify-center items-center gap-4 bg-bg-secondary/30 hover:bg-bg-secondary/50 p-6 border-2 border-border-color hover:border-gold-500 border-dashed rounded-xl text-text-secondary hover:text-gold-500 transition-all cursor-pointer"
                >
                    <div className="flex justify-center items-center bg-bg-primary group-hover:bg-gold-500 rounded-full w-12 h-12 group-hover:text-white transition-colors">
                        <Plus size={24} />
                    </div>
                    <span className="font-medium">Create New List</span>
                </div>

                {lists.map(list => (
                    <div key={list.id} className="group relative bg-bg-secondary hover:shadow-lg p-6 border border-border-color hover:border-gold-500/50 rounded-xl transition-all">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex justify-center items-center bg-gold-500/10 rounded-lg w-10 h-10 text-gold-500">
                                <List size={20} />
                            </div>
                            {list.id !== 'default' && (
                                <button
                                    onClick={async (e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        const confirmed = await showConfirm(`Are you sure you want to delete the list "${list.name}"?`, {
                                            title: "Delete List",
                                            confirmText: "Delete",
                                            cancelText: "Cancel"
                                        });

                                        if (confirmed) {
                                            deleteList(list.id);
                                            showAlert(`List "${list.name}" deleted`, 'success');
                                        }
                                    }}
                                    className="z-10 relative opacity-0 group-hover:opacity-100 p-2 text-text-secondary hover:text-red-500 transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>
                        <h3 className="font-bold text-lg truncate">{list.name}</h3>
                        <p className="mt-1 text-text-secondary text-xs">Custom List</p>

                        <Link to={`/list/${list.id}`} className="absolute inset-0" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoriesPage;
