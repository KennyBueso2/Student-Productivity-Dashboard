import { useEffect, useState } from "react";
import useCourses from "../hooks/useCourses";
import "../styles/AssignmentForm.css";
import Button from "./Button";

function AssignmentForm({
    assignment,
    onAddAssignment,
    onUpdateAssignment,
    onCancel
}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [courseId, setCourseId] = useState("");

    const {
        courses,
        isLoading,
        error
    } = useCourses();

    useEffect(() => {
        setTitle(assignment?.title ?? "");
        setDescription(assignment?.description ?? "");
        setDueDate(assignment?.due_date ?? "");
        setCourseId(assignment?.course_id ?? "");
    }, [assignment]);

    function handleSubmit(event) {
        event.preventDefault();

        const assignmentData = {
            title,
            description,
            due_date: dueDate,
            course_id: Number(courseId)
        };

        if (assignment) {
            onUpdateAssignment(
                assignment.id,
                assignmentData
            );
        } else {
            onAddAssignment(assignmentData);
        }
    }

    if (isLoading) {
        return <p>Loading courses...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <form className="assignment-form "onSubmit={handleSubmit}>
            <h2>
                {assignment
                    ? "Edit Assignment"
                    : "Add Assignment"}
            </h2>

            <div>
                <label>Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) =>
                        setTitle(event.target.value)
                    }
                />
            </div>

            <div>
                <label>Description</label>

                <textarea
                    value={description}
                    onChange={(event) =>
                        setDescription(event.target.value)
                    }
                />
            </div>

            <div>
                <label>Due Date</label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) =>
                        setDueDate(event.target.value)
                    }
                />
            </div>

            <div>
                <label>Course</label>

                <select
                    value={courseId}
                    onChange={(event) =>
                        setCourseId(event.target.value)
                    }
                >
                    <option value="">
                        Select a course
                    </option>

                    {courses.map((course) => (
                        <option
                            key={course.id}
                            value={course.id}
                        >
                            {course.name}
                        </option>
                    ))}
                </select>
            </div>

            <Button variant="primary" type="submit">
                {assignment
                    ? "Update Assignment"
                    : "Add Assignment"}
            </Button>
            {assignment && (
              <button type="button" onClick={onCancel}>Cancel</button>
            )}
        </form>
    );
}

export default AssignmentForm;