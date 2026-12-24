const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

const pomodoroRoutes = require("./routes/pomodoroRoutes");

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use("/api/pomodoro", pomodoroRoutes);

db.run("PRAGMA foreign_keys = ON");

function formatTask(task){
    return {
        id: task.id,
        title: task.title,
        completed: Boolean(task.completed)
    };
}

db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL, 
        completed INTEGER NOT NULL DEFAULT 0
    ) 
    `, (err) => {
        if(err){
            console.error("Error creating tasks table:", err.message);
        } else {
            console.log("Tasks table ready.");
        }
    });

db.run(`
    CREATE TABLE IF NOT EXISTS courses(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        code TEXT NOT NULL,
        professor TEXT,
        credits INTEGER
    )
    `);

db.run(`
    CREATE TABLE IF NOT EXISTS schedule (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        course_id INTEGER NOT NULL,
        day TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        FOREIGN KEY (course_id) REFERENCES courses(id)
    )
    `)

db.run(`
    CREATE TABLE IF NOT EXISTS assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        due_date TEXT, 
        completed INTEGER DEFAULT 0,
        course_id INTEGER NOT NULL,
        FOREIGN KEY (course_id) REFERENCES courses(id)
    )
    `);
db.run(`
    CREATE TABLE IF NOT EXISTS pomodoro_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        duration INTEGER NOT NULL,
        completed_at TEXT NOT NULL
    )
    `);




app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => {
        if(err){
            console.error(err.message);
            return res.status(500).json({
                message: "Failed to fetch tasks"
            });
        }

        res.json(rows.map(formatTask));
    });
});

app.post("/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const sql = `
        INSERT INTO tasks (title, completed)
        VALUES (?, ?)
    `;

    db.run(sql, [title.trim(), 0], function (err) {
        if (err) {
            console.error(err.message);

            return res.status(500).json({
                message: "Failed to create task"
            });
        }

        res.status(201).json({
            id: this.lastID,
            title: title.trim(),
            completed: false
        });
    });
});

app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const { title, completed } = req.body;

    const sql = `
        UPDATE tasks
        SET
            title = COALESCE(?, title),
            completed = COALESCE(?, completed)
        WHERE id = ?
    `;

    db.run(sql, [title, completed, id], function (err) {
        if (err) {
            console.error(err.message);

            return res.status(500).json({
                message: "Failed to update task"
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        db.get(
            "SELECT * FROM tasks WHERE id = ?",
            [id],
            (err, task) => {
                if (err) {
                    return res.status(500).json({
                        message: "Failed to fetch updated task"
                    });
                }

                res.json(formatTask(task));
            }
        );
    });
});

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    db.run(
        "DELETE FROM tasks WHERE id = ?",
        [id],
        function (err) {
            if (err) {
                console.error(err.message);

                return res.status(500).json({
                    message: "Failed to delete task"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Task not found"
                });
            }

            res.json({
                message: "Task deleted successfully"
            });
        }
    );
});

app.get("/courses", (req, res) => {
    db.all("SELECT * FROM courses", [], (err, rows) => {
        if(err){
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch courses"
            });
        }
        res.json(rows);
    });
});

app.post("/courses", (req, res) => {
    const {
        name, code, professor, credits
    } = req.body;

    if(!name || !code){
        return res.status(400).json({
            message: "Course name and code are required"
        });
    }

    db.run(`INSERT INTO courses (name, code, professor, credits) VALUES (?, ?, ?, ?)`, 
        [name, code, professor, credits], 
        function (err){
            if (err){
                console.error(err);
                return res.status(500).json({
                    message: "Failed to create course"
                });
            }

            res.status(201).json({
                id: this.lastID,
                name, 
                code, 
                professor, 
                credits
            });
        }
    )
});

app.delete("/courses/:id", (req, res) => {
    const {id} = req.params;

    db.run("DELETE FROM courses WHERE id = ?", [id], 
        function(err){
            if(err){
                console.error(err);
                return res.status(500).json({
                    message: "Failed to delete course"
                });
            }

            if(this.changes === 0){
                return res.status(404).json({
                    message: "Course not found"
                });
            }

            res.json({
                message: "Course deleted"
            });
        }
    )
})

app.get("/assignments", (req, res) => {
    const sql = `
        SELECT
            assignments.id,
            assignments.title,
            assignments.description,
            assignments.due_date,
            assignments.completed,
            assignments.course_id,
            courses.name AS course_name
        FROM assignments
        JOIN courses
            ON assignments.course_id = courses.id
        ORDER BY assignments.due_date ASC
    `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch assignments"
            });
        }

        res.json(rows);
    });
});

app.post("/assignments", (req, res) => {
    const {title, description, due_date, course_id} = req.body;

    if(!title || !course_id){
        return res.status(400).json({
            message: "Title and course are required"
        });
    }

    const sql = `
        INSERT INTO assignments
        (title, description, due_date, completed, course_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [title, description || "", due_date || null, 0, course_id],
        function (err) {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to create assignment"
                });
            }

            res.status(201).json({
                id: this.lastID,
                title,
                description: description || "",
                due_date: due_date || null,
                completed: 0,
                course_id
            });
        }
    );
});

app.delete("/assignments/:id", (res, req) => {
    const {id} = req.params;

        const sql = `
        DELETE FROM assignments
        WHERE id = ?
    `;

    db.run(sql, [id], function (err) {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to delete assignment"
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.json({
            message: "Assignment deleted successfully"
        });
    });
});

app.put("/assignments/:id", (req, res) => {
    const { id } = req.params;

    const {
        title,
        description,
        due_date,
        course_id,
        completed
    } = req.body;

    const sql = `
        UPDATE assignments
        SET
            title = ?,
            description = ?,
            due_date = ?,
            course_id = ?,
            completed = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [title, description, due_date, course_id, completed, id],
        function (err) {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to update assignment"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Assignment not found"
                });
            }

            db.get(
                `
                SELECT
                    assignments.id,
                    assignments.title,
                    assignments.description,
                    assignments.due_date,
                    assignments.course_id,
                    courses.name AS course_name
                FROM assignments
                JOIN courses
                    ON assignments.course_id = courses.id
                WHERE assignments.id = ?
                `,
                [id],
                (err, assignment) => {
                    if (err) {
                        console.error(err);

                        return res.status(500).json({
                            message: "Failed to retrieve updated assignment"
                        });
                    }

                    res.json(assignment);
                }
            );
        }
    );
});

app.get("/schedule", (req, res) => {
    const sql = `
        SELECT
            schedule.id,
            schedule.course_id,
            courses.name AS course_name,
            schedule.day,
            schedule.start_time,
            schedule.end_time
        FROM schedule
        JOIN courses
            ON schedule.course_id = courses.id
        ORDER BY
            CASE schedule.day
                WHEN 'Monday' THEN 1
                WHEN 'Tuesday' THEN 2
                WHEN 'Wednesday' THEN 3
                WHEN 'Thursday' THEN 4
                WHEN 'Friday' THEN 5
                WHEN 'Saturday' THEN 6
                WHEN 'Sunday' THEN 7
            END,
            schedule.start_time
    `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch schedule"
            });
        }

        res.json(rows);
    });
});

app.post("/schedule", (req, res) => {
    const {
        course_id,
        day,
        start_time,
        end_time
    } = req.body;

    if (
        !course_id ||
        !day ||
        !start_time ||
        !end_time
    ) {
        return res.status(400).json({
            message: "All schedule fields are required"
        });
    }

    const sql = `
        INSERT INTO schedule (
            course_id,
            day,
            start_time,
            end_time
        )
        VALUES (?, ?, ?, ?)
    `;

    db.run(
        sql,
        [
            course_id,
            day,
            start_time,
            end_time
        ],
        function (err) {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to create schedule entry"
                });
            }

            res.status(201).json({
                id: this.lastID,
                course_id,
                day,
                start_time,
                end_time
            });
        }
    );
});

app.delete("/schedule/:id", (req, res) => {
    const { id } = req.params;

    db.run(
        "DELETE FROM schedule WHERE id = ?",
        [id],
        function (err) {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to delete schedule entry"
                });
            }

            res.json({
                message: "Schedule entry deleted"
            });
        }
    );
});

app.put("/schedule/:id", (req, res) => {
    const {id} = req.params;

    const {
        course_id,
        day,
        start_time,
        end_time
    } = req.body;

    if(!course_id || !day || !start_time || !end_time){
        return res.status(400).json({
            message: "All schedule fields are required"
        });
    }

        const sql = `
        UPDATE schedule
        SET
            course_id = ?,
            day = ?,
            start_time = ?,
            end_time = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [
            course_id,
            day,
            start_time,
            end_time,
            id
        ],
        function (err) {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to update schedule entry"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Schedule entry not found"
                });
            }

            res.json({
                id: Number(id),
                course_id,
                day,
                start_time,
                end_time
            });
        });
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});