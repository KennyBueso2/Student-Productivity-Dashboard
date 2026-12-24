import Timer from "../components/Timer";
import "../styles/Timer.css";

function Pomodoro() {
    return (
        <div className="pomodoro-page">
            <div className="pomodoro-header">
                <h1>Pomodoro Timer</h1>
                <p>
                    Stay focused, work in sessions, and take intentional breaks.
                </p>
            </div>

            <Timer />
        </div>
    );
}

export default Pomodoro;