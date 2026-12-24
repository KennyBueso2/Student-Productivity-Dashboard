import { NavLink } from "react-router-dom";
import "../styles/Navigation.css";

function Navigation() {
    return (
        <nav className="navigation">
            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            <NavLink to="/tasks">
                Tasks
            </NavLink>

            <NavLink to="/courses">
                Courses
            </NavLink>

            <NavLink to="/assignments">
                Assignments
            </NavLink>
            <NavLink to="/schedule">Schedule</NavLink>
            <NavLink to="/pomodoro">Pomodoro</NavLink>
            <NavLink to="/statistics">Statistics</NavLink>
        </nav>
    );
}

export default Navigation;