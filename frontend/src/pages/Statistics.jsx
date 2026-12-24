
import "../styles/Statistics.css";

import { useTasks } from "../context/TaskContext";
import useAssignments from "../hooks/useAssignments";
import usePomodoroSessions from "../hooks/usePomodoroSessions";

import {
  isDueWithinDays,
  isToday,
  isThisWeek,
} from "../utils/dateUtils";

import PomodoroChart from "../components/PomodoroChart";

function Statistics() {
  const { sessions, loading, error } = usePomodoroSessions();

  const { tasks } = useTasks();
  const { assignments } = useAssignments();

  if (loading) {
    return (
      <div className="statistics-page">
        <p>Loading statistics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="statistics-page">
        <p>Error loading Pomodoro sessions: {error}</p>
      </div>
    );
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const remainingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const totalTasks = tasks.length;

  const taskCompletionRate =
    totalTasks > 0
      ? (completedTasks / totalTasks) * 100
      : 0;

  const totalAssignments = assignments.length;

  const completedAssignments = assignments.filter(
    (assignment) => assignment.completed
  ).length;

  const pendingAssignments = assignments.filter(
    (assignment) => !assignment.completed
  ).length;

  const upcomingAssignmentCount = assignments.filter(
    (assignment) =>
      isDueWithinDays(assignment.due_date, 7)
  ).length;

  const assignmentCompletionRate =
    totalAssignments > 0
      ? (completedAssignments / totalAssignments) * 100
      : 0;

  const completedSessions = sessions.length;

  const focusTime = sessions.reduce(
    (total, session) =>
      total + Number(session.duration || 0),
    0
  );

  const todaySessions = sessions.filter((session) =>
    isToday(new Date(session.completedAt))
  );

  const todayFocusTime = todaySessions.reduce(
    (total, session) =>
      total + Number(session.duration || 0),
    0
  );

  const weekSessions = sessions.filter((session) =>
    isThisWeek(new Date(session.completedAt))
  );

  const weekFocusTime = weekSessions.reduce(
    (total, session) =>
      total + Number(session.duration || 0),
    0
  );

  const totalFocusMinutes = Math.round(focusTime / 60);
  const todayFocusMinutes = Math.round(todayFocusTime / 60);
  const weekFocusMinutes = Math.round(weekFocusTime / 60);

  return (
    <div className="statistics-page">
      <div className="statistics-header">
        <h1>Productivity Statistics</h1>
        <p>
          Track your productivity and understand your study habits.
        </p>
      </div>

      <section className="statistics-overview">
        <div className="statistics-card">
          <span>Completed Tasks</span>
          <strong>{completedTasks}</strong>
        </div>

        <div className="statistics-card">
          <span>Completed Assignments</span>
          <strong>{completedAssignments}</strong>
        </div>

        <div className="statistics-card">
          <span>Remaining Tasks</span>
          <strong>{remainingTasks}</strong>
        </div>

        <div className="statistics-card">
          <span>Total Tasks</span>
          <strong>{totalTasks}</strong>
        </div>

        <div className="statistics-card">
          <span>Total Assignments</span>
          <strong>{totalAssignments}</strong>
        </div>

        <div className="statistics-card">
          <span>Due This Week</span>
          <strong>{upcomingAssignmentCount}</strong>
        </div>

        <div className="statistics-card">
          <span>Pending Assignments</span>
          <strong>{pendingAssignments}</strong>
        </div>

        <div className="statistics-card">
          <span>Focus Sessions</span>
          <strong>{completedSessions}</strong>
        </div>

        <div className="statistics-card">
          <span>Total Focus Time</span>
          <strong>{totalFocusMinutes} min</strong>
        </div>

        <div className="statistics-card">
          <span>Today's Focus Time</span>
          <strong>{todayFocusMinutes} min</strong>
        </div>

        <div className="statistics-card">
          <span>This Week's Focus Time</span>
          <strong>{weekFocusMinutes} min</strong>
        </div>

        <div className="statistics-card">
          <span>Today's Sessions</span>
          <strong>{todaySessions.length}</strong>
        </div>

        <div className="statistics-card">
          <span>This Week's Sessions</span>
          <strong>{weekSessions.length}</strong>
        </div>
      </section>

      <section className="weekly-productivity">
        <h2>Weekly Productivity</h2>

        <div className="weekly-productivity-grid">
          <div className="productivity-category">
            <h3>Tasks</h3>

            <div className="productivity-category-stats">
              <div className="statistics-card">
                <span>Completed Tasks</span>
                <strong>{completedTasks}</strong>
              </div>

              <div className="statistics-card">
                <span>Completion Rate</span>
                <strong>{taskCompletionRate.toFixed(2)}%</strong>
              </div>
            </div>
          </div>

          <div className="productivity-category">
            <h3>Assignments</h3>

            <div className="productivity-category-stats">
              <div className="statistics-card">
                <span>Completed Assignments</span>
                <strong>{completedAssignments}</strong>
              </div>

              <div className="statistics-card">
                <span>Completion Rate</span>
                <strong>{assignmentCompletionRate.toFixed(2)}%</strong>
              </div>
            </div>
          </div>

          <div className="productivity-category">
            <h3>Focus Time</h3>

            <div className="productivity-category-stats">
              <div className="statistics-card">
                <span>Total Focus Time</span>
                <strong>{totalFocusMinutes} min</strong>
              </div>

              <div className="statistics-card">
                <span>This Week</span>
                <strong>{weekFocusMinutes} min</strong>
              </div>
            </div>
          </div>

          <div className="productivity-category">
            <h3>Pomodoro Sessions</h3>

            <div className="productivity-category-stats">
              <div className="statistics-card">
                <span>Total Sessions</span>
                <strong>{completedSessions}</strong>
              </div>

              <div className="statistics-card">
                <span>Today's Sessions</span>
                <strong>{todaySessions.length}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="statistics-chart">
        <h2>Pomodoro Activity</h2>
        <PomodoroChart sessions={sessions} />
      </section>
    </div>
  );
}

export default Statistics;
