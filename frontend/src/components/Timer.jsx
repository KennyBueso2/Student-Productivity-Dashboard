
import { useEffect, useState } from "react";
import "../styles/Timer.css";

import { usePomodoro } from "../context/PomodoroContext.jsx";
import { completedPomodoroSession } from "../services/pomodoroService.js";

function Timer() {
  const { completedWorkSessions, setCompletedWorkSessions } = usePomodoro();

  // 25 minutes
  const modes = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  const [seconds, setSeconds] = useState(modes.work);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("work");
  const [sessionHistory, setSessionHistory] = useState([]);

  const totalFocusSeconds = sessionHistory
    .filter((session) => session.mode === "work")
    .reduce((total, session) => total + session.duration, 0);

  const totalFocusMinutes = Math.floor(totalFocusSeconds / 60);

  const today = new Date().toDateString();

  const todaysSessions = sessionHistory.filter(
    (session) => new Date(session.id).toDateString() === today,
  );

  const todaysFocusSeconds = todaysSessions
    .filter((session) => session.mode === "work")
    .reduce((total, session) => total + session.duration, 0);

  const todaysFocusMinutes = Math.floor(todaysFocusSeconds / 60);

  const totalSessions = sessionHistory.filter(
    (session) => session.mode === "work",
  ).length;

  const totalSeconds = modes[mode];

  const progress = Math.min(
    100,
    Math.max(0, ((totalSeconds - seconds) / totalSeconds) * 100),
  );

  function addSessionToHistory() {
    const newSession = {
      id: Date.now(),
      mode: "work",
      duration: modes.work,
      completedAt: new Date().toLocaleString([], {
        hour: "numeric",
        minute: "2-digit",
      }),
    };

    setSessionHistory((currentHistory) => [
      newSession,
      ...currentHistory,
    ]);
  }

  function changeMode(newMode) {
    setIsRunning(false);
    setMode(newMode);
    setSeconds(modes[newMode]);
  }

  function getNextMode(currentMode, sessionsCompleted) {
    if (currentMode === "work") {
      if (sessionsCompleted === 4) {
        return "longBreak";
      }

      return "shortBreak";
    }

    return "work";
  }

  /*
   * Timer countdown
   *
   * This effect ONLY handles counting down.
   * Completion is handled separately below.
   */
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds((currentSeconds) => {
        if (currentSeconds <= 1) {
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  /*
   * Handle the timer reaching zero.
   *
   * This is separate from setSeconds() so that we don't
   * update other state while React is processing the
   * setSeconds state update.
   */
  useEffect(() => {
    if (seconds !== 0 || !isRunning) {
      return;
    }

    setIsRunning(false);

    if (mode === "work") {
      const nextSessionsCompleted = completedWorkSessions + 1;

      setCompletedWorkSessions(nextSessionsCompleted);

      addSessionToHistory();

      completePomdoroSession().catch((error) => {
        console.error("Failed to save Pomodoro session:", error);
      })

      completedPomodoroSession().catch((error) => {
        console.error("Failed to save Pomodoro session:", error);
      });

      const nextMode = getNextMode(
        mode,
        nextSessionsCompleted,
      );

      setMode(nextMode);
      setSeconds(modes[nextMode]);

      if (nextMode === "shortBreak") {
        alert(
          "Work session complete! Time for a short break.",
        );
      } else {
        alert(
          "Four work sessions complete! Time for a long break.",
        );
      }

      return;
    }

    if (mode === "longBreak") {
      setCompletedWorkSessions(0);
    }

    const nextMode = getNextMode(
      mode,
      completedWorkSessions,
    );

    setMode(nextMode);
    setSeconds(modes[nextMode]);

    alert("Break complete! Time to work.");
  }, [
    seconds,
    isRunning,
    mode,
    completedWorkSessions,
    setCompletedWorkSessions,
  ]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  function handleStartPause() {
    setIsRunning((current) => !current);
  }

  function handleReset() {
    setIsRunning(false);
    setSeconds(modes[mode]);
    setCompletedWorkSessions(0);
  }

  function handleClearHistory() {
    setSessionHistory([]);
  }

  return (
    <section className="timer-card">
      <h2>Pomodoro Timer</h2>

      <div className="timer-modes">
        <button
          className={mode === "work" ? "active" : ""}
          onClick={() => changeMode("work")}
        >
          Work
        </button>

        <button
          className={mode === "shortBreak" ? "active" : ""}
          onClick={() => changeMode("shortBreak")}
        >
          Short Break
        </button>

        <button
          className={mode === "longBreak" ? "active" : ""}
          onClick={() => changeMode("longBreak")}
        >
          Long Break
        </button>
      </div>

      <h3>
        {mode === "work"
          ? "Work"
          : mode === "shortBreak"
            ? "Short Break"
            : "Long Break"}
      </h3>

      <p className="timer-display">
        {formattedMinutes}:{formattedSeconds}
      </p>

      <div className="timer-progress">
        <div
          className="timer-progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="timer-progress-text">
        {Math.round(progress)}% complete
      </p>

      <p className="completed-sessions">
        Current cycle: {completedWorkSessions}/4
      </p>

      <div className="timer-statistics">
        <div className="timer-stat">
          <span className="timer-stat-label">
            Today's Sessions
          </span>

          <strong>
            {
              todaysSessions.filter(
                (session) => session.mode === "work",
              ).length
            }
          </strong>
        </div>

        <div className="timer-stat">
          <span className="timer-stat-label">
            Focus Time
          </span>

          <strong>{todaysFocusMinutes} min</strong>
        </div>

        <div className="timer-stat">
          <span className="timer-stat-label">
            Total Sessions
          </span>

          <strong>{totalSessions}</strong>
        </div>
      </div>

      <h3>Session History</h3>

      {sessionHistory.length === 0 ? (
        <p>No completed sessions yet.</p>
      ) : (
        <div className="session-history">
          {sessionHistory.map((session) => (
            <div
              className="session-history-item"
              key={session.id}
            >
              <div>
                <strong>Work Session</strong>

                <p>Completed</p>

                <span>{session.completedAt}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {sessionHistory.length > 0 && (
        <button
          className="clear-history-button"
          onClick={handleClearHistory}
        >
          Clear History
        </button>
      )}

      <button
        className="timer-action-button"
        onClick={handleStartPause}
      >
        {isRunning ? "Pause" : "Start"}
      </button>

      <button
        className="timer-action-button"
        onClick={handleReset}
      >
        Reset
      </button>
    </section>
  );
}

export default Timer;

