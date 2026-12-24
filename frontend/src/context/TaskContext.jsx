import { createContext, useContext, useEffect, useState } from "react";
import {
    getTasks,
    createTask,
    deleteTask as deleteTaskRequest,
    updateTask
} from "../services/taskService";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getTasks()
            .then(data => {
                setTasks(data);
            })
            .catch(error => {
                console.error(error);
                setError("Unable to load tasks.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    async function addTask(title) {
        try {
            const newTask = await createTask(title);

            setTasks(previousTasks => [
                ...previousTasks,
                newTask
            ]);
        } catch (error) {
            console.error(error);
            setError("Unable to add task.");

            throw error;
        }
    }

    async function deleteTask(id) {
        try {
            await deleteTaskRequest(id);

            setTasks(previousTasks =>
                previousTasks.filter(task => task.id !== id)
            );
        } catch (error) {
            console.error(error);
            setError("Unable to delete task.");
        }
    }

    async function toggleTask(id) {
        const task = tasks.find(task => task.id === id);

        if (!task) {
            return;
        }

        try {
            const updatedTask = await updateTask(id, {
                completed: !task.completed
            });

            setTasks(previousTasks =>
                previousTasks.map(task =>
                    task.id === id
                        ? updatedTask
                        : task
                )
            );
        } catch (error) {
            console.error(error);
            setError("Unable to update task.");
        }
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                isLoading,
                error,
                addTask,
                deleteTask,
                toggleTask
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}