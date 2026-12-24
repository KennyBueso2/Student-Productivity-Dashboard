import { useTasks } from "../context/TaskContext";
import useAssignments from "../hooks/useAssignments";
import { isOverdue, isDueToday, isDueWithinDays } from "../utils/dateUtils";
import Card from "../components/Card";
import UpcomingAssignments from "../components/UpcomingAssignments";
import "../styles/Dashboard.css";

function Dashboard() {
  const { tasks } = useTasks();

  const {
    assignments,
    isLoading: assignmentsLoading,
    error: assignmentsError,
  } = useAssignments();

  const completedTasks = tasks.filter((task) => task.completed).length;

  const remainingTasks = tasks.length - completedTasks;

  const totalAssignments = assignments.length;

  const overdueAssignments = assignments.filter((assignment) =>
    isOverdue(assignment.due_date),
  ).length;

  const dueTodayAssignments = assignments.filter((assignment) =>
    isDueToday(assignment.due_date),
  ).length;

  const dueThisWeekAssignments = assignments.filter((assignment) =>
    isDueWithinDays(assignment.due_date, 7),
  ).length;

  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div>
          <p className="dashboard-eyebrow">STUDENT PRODUCTIVITY</p>

          <h1>Dashboard</h1>

          <p className="dashboard-subtitle">
            Stay on top of your tasks, assignments, and academic workload.
          </p>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <p className="section-label">OVERVIEW</p>

            <h2>Productivity Overview</h2>
          </div>
        </div>

        <div className="dashboard-stats">
          <Card>
            <div className="stat-card">
              <div className="stat-icon">✓</div>

              <div>
                <p className="stat-label">Total Tasks</p>

                <p className="stat-value">{tasks.length}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="stat-card">
              <div className="stat-icon">✓</div>

              <div>
                <p className="stat-label">Completed</p>

                <p className="stat-value">{completedTasks}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="stat-card">
              <div className="stat-icon">○</div>

              <div>
                <p className="stat-label">Remaining</p>

                <p className="stat-value">{remainingTasks}</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <p className="section-label">DEADLINES</p>

            <h2>Assignment Overview</h2>
          </div>
        </div>

        <div className="dashboard-stats">
          <Card>
            <div className="stat-card">
              <div className="stat-icon">📚</div>

              <div>
                <p className="stat-label">Total Assignments</p>

                <p className="stat-value">{totalAssignments}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="stat-card">
              <div className="stat-icon">!</div>

              <div>
                <p className="stat-label">Due Today</p>

                <p className="stat-value">{dueTodayAssignments}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="stat-card">
              <div className="stat-icon">→</div>

              <div>
                <p className="stat-label">Due This Week</p>

                <p className="stat-value">{dueThisWeekAssignments}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="stat-card">
              <div className="stat-icon">!</div>

              <div>
                <p className="stat-label">Overdue</p>

                <p className="stat-value">{overdueAssignments}</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {assignmentsLoading ? (
        <section className="dashboard-panel">
          <p>Loading assignments...</p>
        </section>
      ) : assignmentsError ? (
        <section className="dashboard-panel">
          <p>{assignmentsError}</p>
        </section>
      ) : (
        <UpcomingAssignments assignments={assignments} />
      )}
    </div>
  );
}

export default Dashboard;
