import useSchedule from "../hooks/useSchedule";
import ScheduleForm from "../components/ScheduleForm";
import useCourses from "../hooks/useCourses";
import { useState } from "react";
import "../styles/Schedule.css";

function Schedule() {
  const {
    schedule,
    isLoading,
    error,
    addScheduleEntry,
    removeScheduleEntry,
    editScheduleEntry,
  } = useSchedule();

  const [editingSchedule, setEditingSchedule] = useState(null);

  const {
    courses,
    isLoading: coursesLoading,
    error: coursesError,
  } = useCourses();

  if (isLoading || coursesLoading) {
    return <p>Loading schedule...</p>;
  }

  if (error || coursesError) {
    return <p>{error}</p>;
  }

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div>
      <h1>Weekly Schedule</h1>

      <ScheduleForm
        courses={courses}
        onAddSchedule={addScheduleEntry}
        scheduleEntry={editingSchedule}
        onUpdateSchedule={editScheduleEntry}
      />

      <div className="schedule-grid">
        {days.map((day) => (
          <div key={day} className="schedule-day">
            <h2>{day}</h2>

            <div className="schedule-day-entries">
              {schedule.filter((entry) => entry.day === day).length === 0 ? (
                <p className="schedule-empty">No classes</p>
              ) : (
                schedule
                  .filter((entry) => entry.day === day)
                  .map((entry) => (
                    <div key={entry.id} className="schedule-entry">
                      <h3>{entry.course_name}</h3>

                      <p>
                        {entry.start_time}
                        {" - "}
                        {entry.end_time}
                      </p>

                      <button onClick={() => setEditingSchedule(entry)}>
                        Edit
                      </button>

                      <button onClick={() => removeScheduleEntry(entry.id)}>
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingSchedule(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;
