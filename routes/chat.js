const { Router } = require("express");
const router = Router();
const Document = require("../models/Document");
const Chat = require("../models/Chat");

router.post("/", async (req, res) => {
  console.log("✅ Chat route hit:", req.body);
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

   
    await Chat.create({
      role: "user",
      content: question,
    });

   
    const docs = await Document.find().limit(5);

    let answer = "";

    if (docs.length === 0) {
      answer =
        "You haven't uploaded any documents yet. Please upload documents first.";
    } else {
      const titles = docs.map(d => d.title).join(", ");

      if (question.toLowerCase().includes("document")) {
        answer = `You have ${docs.length} documents uploaded: ${titles}.`;
      } else if (question.toLowerCase().includes("summary")) {
        answer =
          "Your documents focus on AI systems, architecture, and technical topics.";
      } else {
        answer = `Based on your uploaded documents (${titles}), I can help answer your questions.`;
      }
    }

    
    await Chat.create({
      role: "assistant",
      content: answer,
    });

   
    res.json({ answer });
  } catch (err) {
    console.error("❌ Chat Save Error:", err);
    res.status(500).json({ error: "Chat failed" });
  }
});
module.exports = router;
