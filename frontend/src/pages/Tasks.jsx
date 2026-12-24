import TaskForm from "../components/TaskForm";
import Task from "../components/Task";
import { useTasks } from "../context/TaskContext";
import "../styles/Tasks.css";
import Card from "../components/Card";

function Tasks() {
    const {
        tasks,
        isLoading,
        error,
        addTask,
        deleteTask,
        toggleTask
    } = useTasks();

    const allCompleted =
        tasks.length > 0 &&
        tasks.every(task => task.completed);

    return (
        <div>
            <h1>Tasks</h1>

            <TaskForm onAddTask={addTask} />

            {isLoading && (
                <p>Loading tasks...</p>
            )}

            {!isLoading && error && (
                <p>{error}</p>
            )}

            {!isLoading && !error && (
                <>
                    {tasks.length === 0 && (
                        <p>
                            No tasks yet. Add your first task!
                        </p>
                    )}

                    {tasks.length > 0 && allCompleted && (
                        <p>
                            Great work! You've completed everything.
                        </p>
                    )}

                    {tasks.map(task => (
                        <Task
                            key={task.id}
                            id={task.id}
                            title={task.title}
                            completed={task.completed}
                            onDelete={deleteTask}
                            onToggle={toggleTask}
                        />
                    ))}
                </>
            )}
        </div>
    );
}

export default Tasks;