import Card from "./Card";
import {
    isDueWithinDays,
    getDeadlineLabel
} from "../utils/dateUtils";
import "../styles/UpcomingAssignments.css";

function UpcomingAssignments({ assignments }) {

    const upcomingAssignments = assignments
        .filter(
            assignment =>
                isDueWithinDays(
                    assignment.due_date,
                    7
                )
        )
        .sort(
            (a, b) =>
                new Date(a.due_date) -
                new Date(b.due_date)
        );

    return (
        <section className="upcoming-assignments">

            <div className="section-header">
                <div>
                    <p className="section-label">
                        DEADLINES
                    </p>

                    <h2>Upcoming Assignments</h2>
                </div>

                <span className="assignment-count">
                    {upcomingAssignments.length}
                </span>
            </div>

            {upcomingAssignments.length === 0 ? (
                <Card>
                    <p className="empty-assignments">
                        No assignments due this week.
                    </p>
                </Card>
            ) : (
                <div className="upcoming-assignments-list">

                    {upcomingAssignments.map(
                        assignment => (

                            <Card key={assignment.id}>

                                <div className="upcoming-assignment">

                                    <div className="assignment-info">

                                        <h3>
                                            {assignment.title}
                                        </h3>

                                        <p className="assignment-course">
                                            {assignment.course_name}
                                        </p>

                                    </div>

                                    <div className="assignment-deadline">
                                        {getDeadlineLabel(
                                            assignment.due_date
                                        )}
                                    </div>

                                </div>

                            </Card>
                        )
                    )}

                </div>
            )}

        </section>
    );
}

export default UpcomingAssignments;