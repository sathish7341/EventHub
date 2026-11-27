let registrations = loadRegistrations();

function saveRegistrations() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
}

function initRegistrations() {
  const select = document.getElementById("eventSelect");
  if (!select) {
    return;
  }

  for (let i = 0; i < events.length; i++) {
    const opt = document.createElement("option");
    opt.value = events[i].id;
    opt.textContent = events[i].name;
    select.appendChild(opt);
  }

  const savedEventId = localStorage.getItem("selectedEventId");
  if (savedEventId) {
    select.value = savedEventId;
    localStorage.removeItem("selectedEventId");
  }

  displayRegistrations();
}

function clearErrors() {
  const errs = document.getElementsByClassName("err");
  for (let i = 0; i < errs.length; i++) {
    errs[i].innerText = "";
  }
}

function submitRegistration(event) {
  event.preventDefault();
  clearErrors();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const department = document.getElementById("department").value;
  const year = document.getElementById("year").value;
  const eventId = document.getElementById("eventSelect").value;
  const interests = document.querySelectorAll('input[name="interest"]:checked');
  const comments = document.getElementById("comments").value.trim();

  let valid = true;

  if (name.length < 3) {
    document.getElementById("nameErr").innerText = "Name must be at least 3 characters.";
    valid = false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("emailErr").innerText = "Enter a valid email address.";
    valid = false;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    document.getElementById("mobileErr").innerText = "Enter a 10 digit mobile number.";
    valid = false;
  }

  if (!gender) {
    document.getElementById("genderErr").innerText = "Please select gender.";
    valid = false;
  }

  if (department === "") {
    document.getElementById("deptErr").innerText = "Please select department.";
    valid = false;
  }

  if (year === "") {
    document.getElementById("yearErr").innerText = "Please select year of study.";
    valid = false;
  }

  if (eventId === "") {
    document.getElementById("eventErr").innerText = "Please select an event.";
    valid = false;
  }

  if (interests.length === 0) {
    document.getElementById("interestErr").innerText = "Select at least one area of interest.";
    valid = false;
  }

  if (!valid) {
    return false;
  }

  const chosenEvent = getEventById(eventId);
  const regId = "REG" + (1001 + registrations.length);
  const today = new Date().toLocaleDateString();

  const newReg = {
    regId: regId,
    name: name,
    email: email,
    mobile: mobile,
    gender: gender.value,
    department: department,
    year: year,
    eventId: eventId,
    eventName: chosenEvent.name,
    comments: comments,
    date: today,
    status: "Confirmed"
  };

  registrations.push(newReg);
  saveRegistrations();

  const successBox = document.getElementById("successMsg");
  successBox.style.display = "block";
  successBox.innerHTML =
    "<b>Registration Successful!</b><br>" +
    "Registration ID: " + newReg.regId + "<br>" +
    "Name: " + newReg.name + "<br>" +
    "Event: " + newReg.eventName;

  document.getElementById("regForm").reset();
  displayRegistrations();
  updateDashboard();
  return false;
}

function displayRegistrations() {
  const tbody = document.getElementById("regTableBody");
  const noRegMsg = document.getElementById("noRegMsg");
  if (!tbody) {
    return;
  }

  registrations = loadRegistrations();
  tbody.innerHTML = "";

  if (registrations.length === 0) {
    noRegMsg.style.display = "block";
    return;
  }

  noRegMsg.style.display = "none";

  for (let i = 0; i < registrations.length; i++) {
    const r = registrations[i];
    const row = document.createElement("tr");

    let cancelBtnHtml = "";
    if (r.status === "Confirmed") {
      cancelBtnHtml = '<button type="button" class="btn-danger" onclick="cancelReg(\'' + r.regId + '\')">Cancel</button>';
    } else {
      cancelBtnHtml = "Cancelled";
    }

    row.innerHTML =
      "<td>" + r.regId + "</td>" +
      "<td>" + r.name + "</td>" +
      "<td>" + r.email + "</td>" +
      "<td>" + r.eventName + "</td>" +
      "<td>" + r.date + "</td>" +
      "<td>" + r.status + "</td>" +
      "<td>" +
        '<button type="button" class="btn" onclick="openModal(' + r.eventId + ')">View</button> ' +
        cancelBtnHtml +
      "</td>";

    tbody.appendChild(row);
  }
}

function cancelReg(regId) {
  const ok = confirm("Do you want to cancel registration " + regId + "?");
  if (!ok) {
    return;
  }

  for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].regId === regId) {
      registrations[i].status = "Cancelled";
    }
  }

  saveRegistrations();
  displayRegistrations();
  updateDashboard();
}
