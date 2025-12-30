const form = document.getElementById("internshipForm");
const internshipList = document.getElementById("internshipList");
const submitBtn = document.getElementById("submitBtn");

let internships = JSON.parse(localStorage.getItem("internships")) || [];
displayInternships();
let editIndex = null;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const company = document.getElementById("company").value;
  const role = document.getElementById("role").value;
  const location = document.getElementById("location").value;
  const applicationStartDate = document.getElementById("applicationStartDate").value;
  const applicationEndDate = document.getElementById("applicationEndDate").value;
  const status = document.getElementById("status").value;

  if (editIndex === null) {
    internships.push({ company, role, location, applicationStartDate, applicationEndDate, status });
  } else {
    internships[editIndex] = { company, role, location, applicationStartDate, applicationEndDate, status };
    editIndex = null;
    submitBtn.textContent = "Add Internship";
  }

    localStorage.setItem("internships", JSON.stringify(internships));

  displayInternships();
  form.reset();
});

function displayInternships() {
  internshipList.innerHTML = "";

  internships.forEach((internship, index) => {
    let statusClass = "";

    if (internship.status === "Have not applied") statusClass = "status-have-not-applied";
    if (internship.status === "Applied") statusClass = "status-applied";
    if (internship.status === "Interviewing") statusClass = "status-interviewing";
    if (internship.status === "Offered") statusClass = "status-offered";
    if (internship.status === "Rejected") statusClass = "status-rejected";

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${internship.company}</td>
      <td>${internship.role}</td>
      <td>${internship.location}</td>
      <td>${internship.applicationStartDate}</td>
      <td>${internship.applicationEndDate}</td>
      <td class="${statusClass}">${internship.status}</td>
      <td>
        <button onclick="editInternship(${index})">Update</button>
        <button onclick="deleteInternship(${index})">Delete</button>
      </td>
    `;

    internshipList.appendChild(row);
  });
}

function editInternship(index) {
  const internship = internships[index];

  document.getElementById("company").value = internship.company;
  document.getElementById("role").value = internship.role;
  document.getElementById("location").value = internship.location;
  document.getElementById("applicationStartDate").value = internship.applicationStartDate;
  document.getElementById("applicationEndDate").value = internship.applicationEndDate;
  document.getElementById("status").value = internship.status;

  editIndex = index;
  submitBtn.textContent = "Update Internship";
}

function deleteInternship(index) {
  internships.splice(index, 1);
  localStorage.setItem("internships", JSON.stringify(internships));
  displayInternships();
}

window.editInternship = editInternship;
window.deleteInternship = deleteInternship;

