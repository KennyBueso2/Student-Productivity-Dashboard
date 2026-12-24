import { useState } from "react";
import AssignmentForm from "../components/AssignmentForm";
import useAssignments from "../hooks/useAssignments";
import "../styles/Assignments.css";
import Card from "../components/Card";
import Button from "../components/Button";

function Assignments() {
  const {
    assignments,
    isLoading,
    error,
    addAssignment,
    removeAssignment,
    editAssignment,
  } = useAssignments();

  const [editingAssignment, setEditingAssignment] = useState(null);

  if (isLoading) {
    return <p>Loading assignments...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Assignments</h1>
          <p>Manage your assignments and upcoming deadlines.</p>
        </div>
      </div>
      <section className="page-section">
        <AssignmentForm
          assignment={editingAssignment}
          onAddAssignment={addAssignment}
          onUpdateAssignment={editAssignment}
          onCancel={() => setEditingAssignment(null)}
        />
      </section>

      <section className="page-section">
        <h2>Your Assignments</h2>

        <div className="assignment-list">
          {assignments.length === 0 ? (
            <p>No assignments yet.</p>
          ) : (
            assignments.map((assignment) => (
              <Card className="assignment-card" key={assignment.id}>
                <h3>{assignment.title}</h3>

                <p>{assignment.description}</p>

                <p>Course: {assignment.course_name}</p>

                <p>Due: {assignment.due_date}</p>

                <p>Status: {assignment.completed ? "Completed" : "Pending"}</p>

                <Button
                  variant="danger"
                  onClick={() => removeAssignment(assignment.id)}
                >
                  Delete
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => setEditingAssignment(assignment)}
                >
                  Edit
                </Button>
                <Button
                  variant="primary"
                  onClick={() =>
                    editAssignment(assignment.id, {
                      ...assignment,
                      completed: !assignment.completed,
                    })
                  }
                >
                  {assignment.completed
                    ? "Mark as incomplete"
                    : "Mark as complete"}
                </Button>
              </Card>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Assignments;
