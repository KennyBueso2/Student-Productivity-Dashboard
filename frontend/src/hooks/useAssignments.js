import { useEffect, useState } from "react";
import {
    getAssignments,
    createAssignment,
    deleteAssignment,
    updateAssignment
} from "../services/assignmentService";

function useAssignments() {
    const [assignments, setAssignments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadAssignments() {
            try {
                const data = await getAssignments();

                setAssignments(data);
            } catch (error) {
                console.error(error);
                setError("Unable to load assignments.");
            } finally {
                setIsLoading(false);
            }
        }

        loadAssignments();
    }, []);

    async function addAssignment(assignment) {
        try {
            const newAssignment = await createAssignment(assignment);

            setAssignments((currentAssignments) => [
                ...currentAssignments,
                newAssignment
            ]);
        } catch (error) {
            console.error(error);
            setError("Unable to create assignment.");
        }
    }

    async function removeAssignment(id){
        try{
            await deleteAssignment(id);

            setAssignments((currentAssignments) => currentAssignments.filter((assignment) => assignment.id !== id));
        } catch (error){
            console.error(error);
            setError("Unable to delete assignment");
        }
    }

    async function editAssignment(id, assignment){
        try{
            const updatedAssignment = await updateAssignment(
                id, assignment
            );

            setAssignments((currentAssignments) => 
            currentAssignments.map((assignment) =>
            assignment.id === id ? updateAssignment : assignment));
        } catch (error){
            console.error(error);
            setError("Unable to update assignment");
        }
    }

    return {
        assignments,
        isLoading,
        error,
        addAssignment,
        removeAssignment,
        editAssignment
    };
}

export default useAssignments;