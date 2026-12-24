import Card from "./Card";
import Button from "./Button";

function CourseCard({course, onDelete}){
    return (
        <article>
            <Card>
            <h2>{course.name}</h2>
            <p>Code: {course.code}</p>
            <p>Professor: {course.professor || "Not Specified"}</p>
            <p>Credits: {course.credits}</p>
            <Button variant="danger" onClick={() => onDelete(course.id)}>Delete</Button>
            </Card>
        </article>
    );
}

export default CourseCard;