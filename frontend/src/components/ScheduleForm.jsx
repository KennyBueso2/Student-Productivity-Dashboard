import { useState, useEffect } from "react";

function ScheduleForm({
  courses,
  onAddSchedule,
  scheduleEntry,
  onUpdateSchedule,
}) {
  const [courseId, setCourseId] = useState("");

  const [day, setDay] = useState("Monday");

  const [startTime, setStartTime] = useState("");

  const [endTime, setEndTime] = useState("");

  useEffect(() => {
    if (scheduleEntry) {
      setCourseId(String(scheduleEntry.courseId));
      setDay(scheduleEntry.day);
      setStartTime(scheduleEntry.start_time);
      setEndTime(scheduleEntry.end_time);
    } else {
      setCourseId("");
      setDay("Monday");
      setStartTime("");
      setEndTime("");
    }
  }, [scheduleEntry]);

  function handleSubmit(event) {
    event.preventDefault();

    const scheduleData = {
        course_id: Number(courseId),
        day,
        start_time: startTime,
        end_time: endTime
    };

    if (scheduleEntry) {
        onUpdateSchedule(
            scheduleEntry.id,
            scheduleData
        );
    } else {
        onAddSchedule(scheduleData);
    }
}

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Schedule Entry</h2>
      <label>Course</label>

      <select
        value={courseId}
        onChange={(event) => setCourseId(event.target.value)}
        required
      >
        <option value="">Select a course</option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.name}
          </option>
        ))}
      </select>
      <label>Day</label>
      <select value={day} onChange={(event) => setDay(event.target.value)}>
        <option>Monday</option>
        <option>Tuesday</option>
        <option>Wednesday</option>
        <option>Thursday</option>
        <option>Friday</option>
        <option>Saturday</option>
        <option>Sunday</option>
      </select>

      <label>Start Time</label>

      <input
        type="time"
        value={startTime}
        onChange={(event) => setStartTime(event.target.value)}
        required
      />

      <label>End Time</label>

      <input
        type="time"
        value={endTime}
        onChange={(event) => setEndTime(event.target.value)}
        required
      />

      <button type="submit">{scheduleEntry ? "Update Schedule" : "Add Schedule"}</button>
    </form>
  );
}

export default ScheduleForm;
