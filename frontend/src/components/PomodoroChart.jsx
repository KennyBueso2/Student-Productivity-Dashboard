import { 
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
);

function PomodoroChart({ sessions }) {
    const labels = [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ];

    const dailyTotals = [0, 0, 0, 0, 0, 0, 0];
    
    sessions.forEach((sessions) => {
        const date = new Date(sessions.completed_at);

        const day = date.getDay();

        dailyTotals[day] += Number(sessions.duration || 0);
    })

    const data = {
        labels,
        datasets: [{
            label: "Focus Time (minutes)",
            data: dailyTotals
        }
        ]
    };

    const options = {
        responsive: true, 
        plugins: {
            legend: {
                display: true
            },
            title: {
                display: true, 
                text: "Pomodoro Focus Time"
            }
        }
    };

    return <Bar data={data} options={options} />;

}

export default PomodoroChart;