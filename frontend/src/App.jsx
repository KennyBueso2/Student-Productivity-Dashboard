import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Schedule from "./pages/Schedule";
import Pomodoro from "./pages/Pomodoro";
import Statistics from "./pages/Statistics";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route element={<Layout />}>

                    <Route
                        path="/"
                        element={
                            <Navigate
                                to="/dashboard"
                                replace
                            />
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/tasks"
                        element={<Tasks />}
                    />

                    <Route
                        path="/courses"
                        element={<Courses />}
                    />

                    <Route
                        path="/assignments"
                        element={<Assignments />}
                    />

                    <Route
                        path="/schedule"
                        element={<Schedule/>}
                        />
                    <Route
                        path="/pomodoro"
                        element={<Pomodoro/>}
                        />
                    <Route 
                        path="/statistics"
                        element={<Statistics/>}
                        ></Route>

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;