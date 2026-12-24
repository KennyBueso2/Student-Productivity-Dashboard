import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TaskProvider } from "./context/TaskContext";
import '../src/styles/index.css'
import App from './App.jsx'
import { PomodoroProvider } from './context/PomodoroContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PomodoroProvider>
      <TaskProvider>
        <App />
      </TaskProvider>
    </PomodoroProvider>
  </StrictMode>
)

