const events = [
  {
    id: 1,
    name: "Web Development Workshop",
    category: "Technical Workshop",
    date: "2026-12-05",
    venue: "CS Lab 1",
    fee: "Rs. 200",
    image: "images/workshop.jpg",
    description: "Learn HTML, CSS, and JavaScript to build responsive web pages."
  },
  {
    id: 2,
    name: "AI & Future Tech Seminar",
    category: "Seminar",
    date: "2026-12-10",
    venue: "Main Auditorium",
    fee: "Free",
    image: "images/seminar.jpg",
    description: "Industry experts share insights on artificial intelligence and modern careers."
  },
  {
    id: 3,
    name: "Campus Coding Challenge",
    category: "Coding Competition",
    date: "2026-12-14",
    venue: "Programming Hall",
    fee: "Rs. 150",
    image: "images/competition.jpg",
    description: "Solve programming problems and compete for prizes."
  },
  {
    id: 4,
    name: "Annual Cultural Fest",
    category: "Cultural Event",
    date: "2026-12-18",
    venue: "Open Ground",
    fee: "Rs. 100",
    image: "images/cultural.jpg",
    description: "Music, dance, and drama performances by college students."
  },
  {
    id: 5,
    name: "Career Guidance & Resume Prep",
    category: "Career Development",
    date: "2026-12-22",
    venue: "Seminar Hall 2",
    fee: "Free",
    image: "images/career.jpg",
    description: "Tips for writing resumes and preparing for campus placements."
  }
];

function displayEvents(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  container.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    const ev = list[i];
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML =
      '<img src="' + ev.image + '" alt="' + ev.name + '">' +
      "<h3>" + ev.name + "</h3>" +
      "<p><b>Category:</b> " + ev.category + "</p>" +
      "<p><b>Date:</b> " + ev.date + "</p>" +
      "<p><b>Venue:</b> " + ev.venue + "</p>" +
      "<p><b>Fee:</b> " + ev.fee + "</p>" +
      "<p>" + ev.description + "</p>" +
      '<button type="button" class="btn" onclick="openModal(' + ev.id + ')">View Details</button> ' +
      '<button type="button" class="btn btn-secondary" onclick="goToRegister(' + ev.id + ')">Register Now</button>';

    container.appendChild(card);
  }
}

function getEventById(id) {
  for (let i = 0; i < events.length; i++) {
    if (events[i].id == id) {
      return events[i];
    }
  }
  return null;
}

function openModal(id) {
  const ev = getEventById(id);
  if (!ev) {
    return;
  }

  document.getElementById("modalImg").src = ev.image;
  document.getElementById("modalTitle").textContent = ev.name;
  document.getElementById("modalCategory").textContent = ev.category;
  document.getElementById("modalDate").textContent = ev.date;
  document.getElementById("modalVenue").textContent = ev.venue;
  document.getElementById("modalFee").textContent = ev.fee;
  document.getElementById("modalDesc").textContent = ev.description;

  const regBtn = document.getElementById("modalRegBtn");
  if (regBtn) {
    regBtn.onclick = function () {
      goToRegister(ev.id);
    };
  }

  document.getElementById("detailsModal").style.display = "block";
}

function closeModal() {
  document.getElementById("detailsModal").style.display = "none";
}

function goToRegister(id) {
  localStorage.setItem("selectedEventId", id);
  window.location.href = "registrations.html";
}

function filterEvents() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const matched = [];

  for (let i = 0; i < events.length; i++) {
    const nameMatch = events[i].name.toLowerCase().indexOf(keyword) !== -1;
    const catMatch = category === "All" || events[i].category === category;
    if (nameMatch && catMatch) {
      matched.push(events[i]);
    }
  }

  displayEvents("eventsList", matched);

  const noMsg = document.getElementById("noEventsMsg");
  if (matched.length === 0) {
    noMsg.style.display = "block";
  } else {
    noMsg.style.display = "none";
  }
}

window.onload = function () {
  if (document.getElementById("home-events")) {
    displayEvents("home-events", events.slice(0, 3));
  }
  if (document.getElementById("eventsList")) {
    displayEvents("eventsList", events);
  }
  if (typeof updateDashboard === "function") {
    updateDashboard();
  }
  if (typeof initRegistrations === "function") {
    initRegistrations();
  }
};
