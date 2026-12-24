export async function completedPomodoroSession() {
    const response = await fetch("/api/pomodoro/complete", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ duration: 25, completedAt: new Date().toISOString() }),
    });

    if(!response.ok) {
        throw new Error("Failed to complete pomodoro session");
    }

    return response.json();
}

export async function getPomodoroSessions(){
    const response = await fetch("http://localhost:3000/api/pomodoro/sessions");

    if(!response.ok){
        throw new Error("Failed to fetch pomodoro sessions");
    }

    return response.json();
}