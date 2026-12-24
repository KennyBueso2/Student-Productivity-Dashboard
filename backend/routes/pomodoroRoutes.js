const express = require("express");

const db = require("../database");

const router = express.Router();



router.post("/complete", (req, res) => {
  const duration = req.body.duration || 25;
  const completedAt =
    req.body.completedAt || new Date().toISOString();

  db.run(
    `
      INSERT INTO pomodoro_sessions
      (duration, completed_at)
      VALUES (?, ?)
    `,
    [duration, completedAt],
    function (err) {
      if (err) {
        console.error("Failed to save Pomodoro session:", err);

        return res.status(500).json({
          error: "Failed to save Pomodoro session",
        });
      }

      res.status(201).json({
        message: "Pomodoro session saved!",
        id: this.lastID,
      });
    },
  );
});

router.get("/sessions", (req, res) => {
    db.all(`
        SELECT * FROM pomodoro_sessions
        ORDER BY completed_at DESC
      `, [], (err, rows) => {
        if(err){
          console.error(err);
          return res.status(500).json({error: "Failed to retrieve Pomodoro sessions" });
        }

        res.json(rows);
      });
});

module.exports = router;
