const submitButton = document.getElementById("submitMaintenance");
const equipment = document.getElementById("equipment");
const issue = document.getElementById("issue");
const message = document.getElementById("maintenanceMessage");
const deleteButton = document.getElementById("deleteMaintenance");

submitButton.addEventListener("click", function () {

    if (
        equipment.value === "Select Equipment" ||
        issue.value.trim() === ""
    ) {
        message.textContent = "Please complete all maintenance ticket fields.";
        return;
    }

    const ticket = {
        equipment: equipment.value,
        issue: issue.value
    };

    let tickets =
        JSON.parse(localStorage.getItem("maintenanceTickets")) || [];

    tickets.push(ticket);

    localStorage.setItem(
        "maintenanceTickets",
        JSON.stringify(tickets)
    );

    displayMaintenanceTickets();

    message.textContent = "Maintenance ticket submitted.";

    issue.value = "";
});

function displayMaintenanceTickets() {

    const tableBody = document.getElementById("maintenanceTableBody");

    tableBody.innerHTML = "";

    const tickets =
        JSON.parse(localStorage.getItem("maintenanceTickets")) || [];

    tickets.forEach(function (ticket) {

        const row = tableBody.insertRow();

        const selectCell = row.insertCell();
        const equipmentCell = row.insertCell();
        const issueCell = row.insertCell();

        selectCell.innerHTML = '<input type="checkbox">';
        equipmentCell.textContent = ticket.equipment;
        issueCell.textContent = ticket.issue;

    });

}

displayMaintenanceTickets();

deleteButton.addEventListener("click", function () {

    let tickets =
        JSON.parse(localStorage.getItem("maintenanceTickets")) || [];

    const checkboxes =
        document.querySelectorAll("#maintenanceTableBody input[type='checkbox']");

    tickets = tickets.filter((ticket, index) => !checkboxes[index].checked);

    localStorage.setItem(
        "maintenanceTickets",
        JSON.stringify(tickets)
    );

    displayMaintenanceTickets();

});