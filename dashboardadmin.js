async function loadDashboard() {
  const res = await fetch("http://localhost:3000/api/dashboard");
  const data = await res.json();

window.onload = function () {


  let users = JSON.parse(localStorage.getItem("users")) || [];


  let loginCount = localStorage.getItem("loginCount") || 0;


  document.getElementById("totalUsers").innerText = users.length;
  document.getElementById("loginCount").innerText = loginCount;


  let table = document.getElementById("userTable");

  users.forEach(user => {
    let row = table.insertRow();
    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.status}</td>
    `;
  });
};



  // Cards
  document.getElementById("usersCount").innerText = data.totalUsers;
  document.getElementById("loginCount").innerText = data.loginCount;
  document.getElementById("viewsCount").innerText = data.dashboardViews;
  document.getElementById("feedbackCount").innerText = data.feedbackMessages;

  // Users table
  const tbody = document.querySelector("#usersTable tbody");
  tbody.innerHTML = "";
  data.users.forEach(u => {
    tbody.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.status}</td>
      </tr>`;
  });

  // Activity
  const activityList = document.getElementById("activityList");
  activityList.innerHTML = "";
  data.activities.forEach(a => {
    activityList.innerHTML += `<li>${a.message}</li>`;
  });
}

// Load dashboard on page open
loadDashboard();

// Count dashboard view
fetch("http://localhost:3000/api/view", { method: "POST" });