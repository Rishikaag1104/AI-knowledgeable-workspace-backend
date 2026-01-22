const express = require("express");
const Document = require("../models/Document");
const multer = require("multer");
const path = require("path");
const router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });
router.get("/", async (req, res) => {
  try {
    const documents = await Document.find();
    res.json(documents);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch documents" });
  }
});

router.post("/", async (req, res) => {
  try {
    const doc = await Document.create({
      title: req.body.title,
      fileName: req.body.fileName,
    });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: "Failed to create document" });
  }
});

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { title } = req.body;
    const fileName = req.file.filename;

    const doc = await Document.create({
      title,
      fileName,
      status: "uploaded",
    });

    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to upload document" });
  }
});


module.exports = router;
