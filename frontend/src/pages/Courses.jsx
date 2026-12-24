import useCourses from "../hooks/useCourses";
import CourseForm from "../components/CourseForm";
import CourseCard from "../components/CourseCard";

function Courses() {
    const {
        courses,
        isLoading,
        error,
        addCourse,
        deleteCourse
    } = useCourses();

    return (
        <main>
            <h1>Courses</h1>

            <CourseForm onAddCourse={addCourse} />

            {isLoading && (
                <p>Loading courses...</p>
            )}

            {error && (
                <p>{error}</p>
            )}

            {!isLoading && courses.length === 0 && (
                <p>No courses yet.</p>
            )}

            <section>
                {courses.map(course => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        onDelete={deleteCourse}
                    />
                ))}
            </section>
        </main>
    );
}

export default Courses;