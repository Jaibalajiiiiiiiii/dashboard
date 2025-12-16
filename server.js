const express = require("express");
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname)));


app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

const DATA_FILE = path.join(__dirname, 'dashboardData.json');

let dashboardData = {
  totalUsers: 1,
  loginCount: 0,
  dashboardViews: 0,
  feedbackMessages: 0,
  users: [
    { name: "John", email: "john@example.com", status: "Active" }
  ],
  activities: []
};


if (fs.existsSync(DATA_FILE)) {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    dashboardData = JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load dashboard data:', e);
  }
}

function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(dashboardData, null, 2));
  } catch (e) {
    console.error('Failed to save dashboard data:', e);
  }
}


app.get("/api/dashboard", (req, res) => {
  res.json(dashboardData);
});

app.post("/api/login", (req, res) => {
  const payload = req.body && req.body.user;
  dashboardData.loginCount++;

  if (payload && typeof payload === 'object') {
    const email = (payload.email || '').toLowerCase();
    const name = payload.name || email || 'Unknown';
    // if user not already recorded, add to users
    const exists = dashboardData.users.some(u => (u.email || '').toLowerCase() === email || (u.name || '') === name);
    if (!exists) {
      const newUser = { name, email, status: payload.status || 'Active' };
      dashboardData.users.push(newUser);
      dashboardData.totalUsers = (dashboardData.totalUsers || 0) + 1;
      dashboardData.activities.unshift({ type: 'User', message: `New user registered: ${name} (${email})` });
    }
    dashboardData.activities.unshift({ type: "Login", message: `User logged in: ${name} (${email})` });
  } else {
    dashboardData.activities.unshift({ type: "Login", message: "User logged in" });
  }
  saveData();
  res.sendStatus(200);
});


app.post("/api/view", (req, res) => {
  dashboardData.dashboardViews++;
  dashboardData.activities.unshift({
    type: "View",
    message: "Dashboard viewed"
  });
  saveData();
  res.sendStatus(200);
});


app.post("/api/user", (req, res) => {
  const user = req.body;
  dashboardData.users.push(user);
  dashboardData.totalUsers++;
  dashboardData.activities.unshift({
    type: "User",
    message: "New user registered"
  });
  saveData();
  res.sendStatus(201);
});

process.on('SIGINT', () => {
  saveData();
  process.exit();
});

app.listen(3000, () => console.log("Server running on port 3000"));