import Card from "./Card";
import Button from "./Button";

function Task({
    id,
    title,
    completed,
    onDelete,
    onToggle
}) {
    return (
        <div>
            <Card>
            <span>
                {completed ? "☑" : "☐"} {title}
            </span>

            <button onClick={() => onToggle(id)}>
                {completed ? "Undo" : "Complete"}
            </button>

            <Button variant="danger" onClick={() => onDelete(id)}>
                Delete
            </Button>
            </Card>
        </div>
    );
}

export default Task;