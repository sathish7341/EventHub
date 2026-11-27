var STORAGE_KEY = "eventhub_registrations";

function loadRegistrations() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function updateDashboard() {
  const totalEventsEl = document.getElementById("stat-total-events");
  if (!totalEventsEl) {
    return;
  }

  const regs = loadRegistrations();
  let techCount = 0;
  let culturalCount = 0;
  let cancelledCount = 0;

  for (let i = 0; i < events.length; i++) {
    if (events[i].category === "Technical Workshop" || events[i].category === "Coding Competition") {
      techCount++;
    }
    if (events[i].category === "Cultural Event") {
      culturalCount++;
    }
  }

  for (let j = 0; j < regs.length; j++) {
    if (regs[j].status === "Cancelled") {
      cancelledCount++;
    }
  }

  totalEventsEl.textContent = events.length;
  document.getElementById("stat-total-registrations").textContent = regs.length;
  document.getElementById("stat-technical-events").textContent = techCount;
  document.getElementById("stat-cultural-events").textContent = culturalCount;
  document.getElementById("stat-cancelled-registrations").textContent = cancelledCount;
}
