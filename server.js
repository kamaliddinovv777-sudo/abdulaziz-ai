
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("."));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/api/search", async (req, res) => {
  const q = req.query.q;

  if (!q) {
    return res.status(400).json({ error: "Savol yozing" });
  }

  res.json({
    message: "Qidiruv serveri ishlayapti",
    query: q
  });
});

app.listen(process.env.PORT || 3000);
