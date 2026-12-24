import {createContext, useContext, useState} from 'react';

const PomodoroContext = createContext();

export function PomodoroProvider({ children }) {
    const [completedWorkSessions, setCompletedWorkSessions] = useState(0);

    return (
        <PomodoroContext.Provider value={{ completedWorkSessions, setCompletedWorkSessions }}>
            {children}
        </PomodoroContext.Provider>
    );
}

export function usePomodoro() {
    return useContext(PomodoroContext);
}