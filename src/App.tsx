import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { ThemeProvider } from './context/ThemeProvider';
import { TaskProvider } from './context/TaskProvider';
import { AlertProvider } from './context/AlertProvider';
import { DialogProvider } from './context/DialogProvider';

// Pages
import HomePage from './pages/HomePage';
import TaskPage from './pages/TaskPage';
import CategoriesPage from './pages/CategoriesPage';

function App() {
    return (
        <ThemeProvider>
            <DialogProvider>
                <AlertProvider>
                    <TaskProvider>
                        <BrowserRouter>
                            <Routes>
                                <Route path="/" element={<Layout />}>
                                    <Route index element={<HomePage />} />
                                    <Route path="important" element={<TaskPage filter="important" />} />
                                    <Route path="day" element={<TaskPage filter="today" />} />
                                    <Route path="upcoming" element={<TaskPage filter="upcoming" />} />
                                    <Route path="tasks" element={<TaskPage filter="all" />} />
                                    <Route path="completed" element={<TaskPage filter="completed" />} />
                                    <Route path="categories" element={<CategoriesPage />} />
                                    <Route path="list/:id" element={<TaskPage filter="all" />} />
                                </Route>
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </BrowserRouter>
                    </TaskProvider>
                </AlertProvider>
            </DialogProvider>
        </ThemeProvider>
    );
}

export default App;
