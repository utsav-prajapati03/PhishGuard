const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

// Educational endpoint: handle simulation submit securely
app.post("/simulate", (req, res) => {
  // We do not save, store, or transmit any input values.
  // Instead, immediately redirect to warning page.
  res.redirect("/warning");
});

app.get("/warning", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "warning.html"));
});

app.get("/awareness", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "awareness.html"));
});

const DEFAULT_PORT = 4000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`[Phishing Demo Site] Running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Phishing Demo Site] Port ${port} is in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error("[Phishing Demo Site] Server error:", err);
    }
  });
}

startServer(DEFAULT_PORT);
