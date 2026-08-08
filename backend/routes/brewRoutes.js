const express = require("express");
const db = require("../database/database");

const router = express.Router();

// GET all brews
router.get("/", (req, res) => {
  const brews = db
    .prepare("SELECT * FROM brews ORDER BY created_at DESC")
    .all();

  res.json(brews);
});

// POST a new brew
router.post("/", (req, res) => {
  const { coffeeName, method, rating, notes } = req.body;

  if (!coffeeName || !method || !rating || !notes) {
    return res.status(400).json({
      message: "Please provide all brew information.",
    });
  }

  const statement = db.prepare(`
    INSERT INTO brews (
      coffee_name,
      method,
      rating,
      notes
    )
    VALUES (?, ?, ?, ?)
  `);

  const result = statement.run(
    coffeeName,
    method,
    rating,
    notes
  );

  const newBrew = db
    .prepare("SELECT * FROM brews WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(newBrew);
});

// PUT/update a brew
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  const { coffeeName, method, rating, notes } = req.body;

  const result = db
    .prepare(`
      UPDATE brews
      SET
        coffee_name = ?,
        method = ?,
        rating = ?,
        notes = ?
      WHERE id = ?
    `)
    .run(
      coffeeName,
      method,
      rating,
      notes,
      id
    );

  if (result.changes === 0) {
    return res.status(404).json({
      message: "Brew not found.",
    });
  }

  const updatedBrew = db
    .prepare("SELECT * FROM brews WHERE id = ?")
    .get(id);

  res.json(updatedBrew);
});

// DELETE a brew
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const brew = db
    .prepare("SELECT * FROM brews WHERE id = ?")
    .get(id);

  if (!brew) {
    return res.status(404).json({
      message: "Brew not found.",
    });
  }

  db.prepare("DELETE FROM brews WHERE id = ?").run(id);

  res.json({
    message: "Brew deleted successfully.",
    brew: brew,
  });
});

module.exports = router;