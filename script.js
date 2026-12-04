
// the HTML elements and stuff
const applicationForm = document.getElementById("applicationForm");
const companyInput = document.getElementById("company");
const positionInput = document.getElementById("position");
const dateInput = document.getElementById("date");
const statusInput = document.getElementById("status");

const applicationList = document.getElementById("applicationList");
const searchInput = document.getElementById("search");
const filterStatus = document.getElementById("filterStatus");

// Load applications that are save
let applications = [];

try {
    applications = JSON.parse(
        localStorage.getItem("applications")
    ) || [];
} catch (error) {
    applications = [];
}

// Save applications in the browser
function saveApplications() {
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

// Add new application
applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const application = {
        id: Date.now(),
        company: companyInput.value.trim(),
        position: positionInput.value.trim(),
        date: dateInput.value,
        status: statusInput.value
    };

    applications.push(application);

    saveApplications();
    displayApplications();

    applicationForm.reset();
});

// Display applications
function displayApplications() {

    applicationList.replaceChildren();

    const searchText = searchInput.value.toLowerCase();
    const selectedStatus = filterStatus.value;

    const filteredApplications = applications.filter(function(app) {

        const matchesSearch =
            app.company.toLowerCase().includes(searchText) ||
            app.position.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            app.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    if (filteredApplications.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No matching applications found.";
        applicationList.appendChild(message);
    }

    filteredApplications.forEach(function(app) {

        const card = document.createElement("div");
        card.className = "application-card";

        const company = document.createElement("h3");
        company.textContent = app.company;

        const position = document.createElement("p");
        position.textContent = "Position: " + app.position;

        const date = document.createElement("p");
        date.textContent = "Date: " +
            new Date(app.date + "T00:00:00").toLocaleDateString();

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = app.status;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteApplication(app.id);
        });

        card.appendChild(company);
        card.appendChild(position);
        card.appendChild(date);
        card.appendChild(status);
        card.appendChild(document.createElement("br"));
        card.appendChild(deleteButton);

        applicationList.appendChild(card);
    });

    updateStatistics();
}

// Delete application
function deleteApplication(id) {

    applications = applications.filter(function(app) {
        return app.id !== id;
    });

    saveApplications();
    displayApplications();
}

// upd statistics
function updateStatistics() {

    document.getElementById("totalCount").textContent =
        applications.length;

    document.getElementById("interviewCount").textContent =
        applications.filter(function(app) {
            return app.status === "Interview";
        }).length;

    document.getElementById("offerCount").textContent =
        applications.filter(function(app) {
            return app.status === "Offer";
        }).length;
}

// Search for applications
searchInput.addEventListener("input", displayApplications);

// Filter by the status of the application
filterStatus.addEventListener("change", displayApplications);

// Show saved applications when the page opens
displayApplications();
