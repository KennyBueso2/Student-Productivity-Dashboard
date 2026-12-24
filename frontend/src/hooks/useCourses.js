import { useEffect, useState } from "react";

import {
    getCourses,
    createCourse,
    deleteCourse as deleteCourseFromAPI
} from "../services/courseService";

function useCourses() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadCourses() {
            try {
                const data = await getCourses();

                setCourses(data);
            } catch (error) {
                console.error(error);

                setError("Unable to load courses.");
            } finally {
                setIsLoading(false);
            }
        }

        loadCourses();
    }, []);

    async function addCourse(course) {
        try {
            const newCourse = await createCourse(course);

            setCourses(previousCourses => [
                ...previousCourses,
                newCourse
            ]);
        } catch (error) {
            console.error(error);

            setError("Unable to create course.");

            throw error;
        }
    }

    async function deleteCourse(id) {
        try {
            await deleteCourseFromAPI(id);

            setCourses(previousCourses =>
                previousCourses.filter(course => course.id !== id)
            );
        } catch (error) {
            console.error(error);

            setError("Unable to delete course.");

            throw error;
        }
    }

    return {
        courses,
        isLoading,
        error,
        addCourse,
        deleteCourse
    };
}

export default useCourses;