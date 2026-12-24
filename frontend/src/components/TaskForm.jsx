import {useState} from "react";

function TaskForm({onAddTask}){

    const [title, setTitle] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const trimmedTitle = title.trim();

    async function handleSubmit(event){
        event.preventDefault();

        if(trimmedTitle === ""){
            return;
        }

        try{
            setIsSubmitting(true);

            await onAddTask(trimmedTitle);

            setTitle("");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter a task..." value={title} onChange={(event) => setTitle(event.target.value)}>
            </input>
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Adding..." : "Add Task"}
            </button>
        </form>
    );
}

export default TaskForm;