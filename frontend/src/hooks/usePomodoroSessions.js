import { useEffect, useState } from "react";

function usePomodoroSessions() {
    const [sessions, setSessions] = useState([]);
    const [isloading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/pomodoro/sessions", {
                    credentials: "include",
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch Pomodoro sessions");
                }

                const data = await response.json();

                setSessions(data);
            } catch (err) {
                console.error("Error fetching Pomodoro sessions:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, []);

    return {
        sessions,
        isloading,
        error,
    };
}

export default usePomodoroSessions;