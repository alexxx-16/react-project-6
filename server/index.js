import express from "express";
import cors from "cors"; // cross-origin resourse sharing: share between 2 websites
import { query } from "./db.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/notes", async (req, res) => {
  const result = await query("SELECT * FROM notes ORDER BY created_at DESC ");
  res.json(result.rows);
});

app.post("/api/notes", async (req, res) => {
  const { title, content } = req.body;

  try {
    const result = await query(
      "INSERT INTO notes (title, content) VALUES ($1,$2) RETURNING *",
      [title, content],
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err, "Error posting note.");
  }
});

app.delete("/api/notes/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await query("DELETE FROM notes WHERE id = $1 RETURNING *", [id]);
    res.status(200).json({ message: "Note deleted successfully." });
  } catch (error) {
    console.error(error);
  }
});

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});
