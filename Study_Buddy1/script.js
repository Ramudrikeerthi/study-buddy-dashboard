let time = 1500,
  interval = null,
  score = 0;

/* Load saved data */
window.onload = function () {
  document.getElementById("editor").value = localStorage.getItem("notes") || "";
  document.getElementById("tasks").innerHTML =
    localStorage.getItem("tasks") || "";
  document.getElementById("streak").innerText =
    localStorage.getItem("streak") || 0;
};

/* Navigation */
function showSection(s) {
  document
    .querySelectorAll(".main > div")
    .forEach((d) => (d.style.display = "none"));
  document.getElementById(s + "-section").style.display = "block";
}

/* Dark */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* User */
function saveUser() {
  let u = document.getElementById("username").value;
  localStorage.setItem("user", u);
}

/* Chat */
function sendMessage() {
  let u = localStorage.getItem("user") || "User";
  let lang = document.getElementById("language").value;
  let msg = document.getElementById("message").value;

  document.getElementById("chat").innerHTML +=
    `<div><b>${u} (${lang}):</b> ${msg}</div>`;
}

/* Timer */
function updateTimer() {
  let m = Math.floor(time / 60)
    .toString()
    .padStart(2, "0");
  let s = (time % 60).toString().padStart(2, "0");

  document.getElementById("timer").innerText = `${m}:${s}`;
  document.getElementById("progress").style.width =
    ((1500 - time) / 1500) * 100 + "%";

  if (time <= 0) {
    clearInterval(interval);
    score += 10;
    addLeaderboard();
    addBadge();
    let streak = (parseInt(localStorage.getItem("streak")) || 0) + 1;
    localStorage.setItem("streak", streak);
    document.getElementById("streak").innerText = streak;
    alert("🎉 Completed!");
  }
  time--;
}

function startTimer() {
  if (!interval) interval = setInterval(updateTimer, 1000);
}
function endTimer() {
  clearInterval(interval);
  interval = null;
}
function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 1500;
}

/* Leaderboard */
function addLeaderboard() {
  let u = localStorage.getItem("user") || "User";
  let list = document.getElementById("leaderboard");

  list.innerHTML += `<li>${u} - ${score}</li>`;
}

/* Badges */
function addBadge() {
  let b = document.getElementById("badges");
  if (score >= 10) b.innerHTML += "🥉 Beginner<br>";
  if (score >= 50) b.innerHTML += "🥈 Pro<br>";
  if (score >= 100) b.innerHTML += "🥇 Master<br>";
}

/* Tasks (FIXED SAVE) */
function addTask() {
  let t = document.getElementById("taskInput").value;
  let tasks = document.getElementById("tasks");

  tasks.innerHTML += `<li onclick="this.remove();saveTasks()">${t}</li>`;
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("tasks").innerHTML);
}

/* Notes */
function loadNotes(l) {
  let data = {
    python: "Basics → OOP → Django → AI",
    java: "OOP → Collections → Spring",
    web: "HTML → CSS → JS → React",
    c: "Pointers → Files",
    cpp: "OOP → STL",
    js: "DOM → Async → Node",
    dsa: "Arrays → Trees → Graphs",
  };
  document.getElementById("notes").innerText = data[l];
}

/* FIXED SAVE NOTES */
function saveNotes() {
  let text = document.getElementById("editor").value;
  localStorage.setItem("notes", text);
  alert("Notes Saved ✅");
}
