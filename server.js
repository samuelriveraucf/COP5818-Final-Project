const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("./budget.db", (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log("Connected to SQLite database.");

        db.run(`
            CREATE TABLE IF NOT EXISTS expenses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                description TEXT NOT NULL,
                amount_cents INTEGER NOT NULL
            )
        `);
    }
});

app.get("/test", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/expenses", (req, res) => {
    db.all(
        "SELECT * FROM expenses",
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json(rows);
        }
    );
});

app.get("/summary", (req, res) => {
    db.get(
        "SELECT SUM(amount_cents) as total FROM expenses",
        [],
        (err, row) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                total_cents: row.total || 0,
                total_dollars: ((row.total || 0) / 100).toFixed(2)
            });
        }
    );
});

app.post("/expenses", (req, res) => {

    const { description, amount_cents } = req.body;

    if (!description || !amount_cents) {
        return res.status(400).json({
            error: "Description and amount are required."
        });
    }

    db.run(
        "INSERT INTO expenses (description, amount_cents) VALUES (?, ?)",
        [description, amount_cents],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                id: this.lastID,
                message: "Expense added successfully"
            });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});