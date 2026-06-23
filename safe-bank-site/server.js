const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, "public")));

const demoUser = {
  username: "pujan",
  password: "123456"
};

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === demoUser.username &&
    password === demoUser.password
  ) {
    return res.sendFile(path.join(__dirname, "views", "dashboard.html"));
  }

  // Elegant error page adhering to our premium style
  return res.status(401).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Login Failed - Safe Bank</title>
      <link rel="icon" type="image/png" href="/images/favicon.png">
      <link rel="stylesheet" href="/css/style.css">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
    </head>
    <body>
      <div class="container">
        <div class="card error-card">
          <div class="error-icon"><i class="fa-solid fa-circle-xmark" style="color: var(--danger);"></i></div>
          <h2>Authentication Failed</h2>
          <p>The username or password you entered is incorrect. Please try again.</p>
          <div class="demo-box">
            <strong>Hint:</strong> Use the demo credentials below:
            <br>Username: <code>pujan</code>
            <br>Password: <code>123456</code>
          </div>
          <a href="/" class="btn-primary-link"><i class="fa-solid fa-arrow-left"></i> Return to Login</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get("/security-tips", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "security-tips.html"));
});

const DEFAULT_PORT = 3000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`[Safe Bank Site] Running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Safe Bank Site] Port ${port} is in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error("[Safe Bank Site] Server error:", err);
    }
  });
}

startServer(DEFAULT_PORT);
