const API_URL = "http://localhost:3000";

export async function getAssignments() {
    const response = await fetch(`${API_URL}/assignments`);

    if (!response.ok) {
        throw new Error("Failed to fetch assignments");
    }

    return response.json();
}

export async function createAssignment(assignment) {
    const response = await fetch(`${API_URL}/assignments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(assignment)
    });

    if (!response.ok) {
        throw new Error("Failed to create assignment");
    }

    return response.json();
}

export async function deleteAssignment(id){
    const response = await fetch(`${API_URL}/assignments/${id}`, {
        method: "DELETE"
    });

    if(!response.ok){
        throw new Error("Failed to delete assignment");
    }

    return response.json();
}

export async function updateAssignment(id, assignment){
    const response = await fetch(`${API_URL}/assignments/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(assignment)
    });

    if(!response.ok){
        throw new Error("Failed to update assignment");
    }

    return response.json();
}

export async function editAssignment(id, assignment){
    const response = await fetch(`${API_URL}/assignments/${id}`, {
        method: "PUT",
        headers:{
            "Content-Type": "application.json"
        },
        body: JSON.stringify(assignment)
    });

    if(!response.ok){
        throw new Error("Failed to update assignment");
    }

    return response.json();
}