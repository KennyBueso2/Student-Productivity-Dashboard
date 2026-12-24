const API_URL = "http://localhost:3000/courses";

export async function getCourses(){
    const response = await fetch(API_URL);

    if(!response.ok){
        throw new Error("Failed to fetch courses");
    }

    return response.json();
}

export async function createCourse(course){
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(course)
    });

    if(!response.ok){
        throw new Error("Failed to create course");
    }

    return response.json();
}

export async function deleteCourse(id){
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if(!response.ok){
        throw new Error("Failed to delete course");
    }

    return response.json();
}