const API_URL = "http://localhost:3000/schedule";

export async function getSchedule(){
    const response = await fetch(API_URL);

    if(!response.ok){
        throw new Error("Failed to fetch schedule");
    }

    return response.json();
}

export async function createSchedule(scheduleEntry){
    const response = await fetch(API_URL, {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify(scheduleEntry),
    });

    if(!response.ok){
        throw new Error("Failed to create schedule entry");
    }

    return response.json();
}

export async function deleteSchedule(id){
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if(!response.ok){
        throw new Error("Failed to delete schedule entry");
    }

    return response.json();
}

export async function updateSchedule(id, scheduleEntry){
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",

        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(scheduleEntry),
    });

    if(!response.ok){
        throw new Error("Failed to update schedule entry");
    }

    return response.json();
}