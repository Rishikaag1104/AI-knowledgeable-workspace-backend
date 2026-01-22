const express = require("express");
const router = express.Router();
const Document = require("../models/Document");


router.get("/", async (req, res) => {
  try {
    const docs = await Document.find();

    const docCount = docs.length;

    const titlesText = docs.map(d => d.title).join(" ");
    const keywords = titlesText
      .split(" ")
      .filter(w => w.length > 4)
      .slice(0, 6);

    const summary =
      docCount === 0
        ? "No documents uploaded yet."
        : `This workspace contains ${docCount} documents focused on ${keywords.join(
            ", "
          )}.`;

    res.json({
      summary,
      docCount,
      keywords,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch insights" });
  }
});

module.exports = router;
