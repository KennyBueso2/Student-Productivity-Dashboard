import { useState } from "react";
import Button from "./Button";

function CourseForm({ onAddCourse }) {
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        professor: "",
        credits: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!formData.name.trim() || !formData.code.trim()) {
            return;
        }

        try {
            setIsSubmitting(true);

            await onAddCourse({
                ...formData,
                credits: Number(formData.credits)
            });

            setFormData({
                name: "",
                code: "",
                professor: "",
                credits: ""
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Course name"
            />

            <input
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="Course code"
            />

            <input
                name="professor"
                value={formData.professor}
                onChange={handleChange}
                placeholder="Professor"
            />

            <input
                name="credits"
                type="number"
                value={formData.credits}
                onChange={handleChange}
                placeholder="Credits"
            />

            <Button
                variant="primary"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Adding..." : "Add Course"}
            </Button>
        </form>
    );
}

export default CourseForm;