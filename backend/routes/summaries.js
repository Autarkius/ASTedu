const express = require("express");
const prisma = require("../libs/prisma");
const router = express.Router();

// One summary on its own, so a shared link can open that exact file without
// knowing which subject it belongs to. Ids are the database's own numbers.
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ error: "Summary not found" });
  }

  try {
    const summary = await prisma.summary.findUnique({ where: { id } });
    if (!summary) return res.status(404).json({ error: "Summary not found" });
    res.json(summary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
