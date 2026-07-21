const submitButton = document.getElementById("submitReservation");
const equipment = document.getElementById("equipment");
const date = document.getElementById("date");

const todayString = new Date().toLocaleDateString("en-CA");
date.setAttribute("min", todayString);
const time = document.getElementById("time");
const message = document.getElementById("reservationMessage");
const deleteButton = document.getElementById("deleteSelected");

submitButton.addEventListener("click", function () {

    if (
        equipment.value === "Select Equipment" ||
        date.value === "" ||
        time.value === ""
    ) {
        message.textContent = "Please complete all reservation fields.";
        return;
    }

    const today = new Date();
today.setHours(0, 0, 0, 0);

const selectedDate = new Date(date.value + "T00:00:00");

if (selectedDate < today) {
    message.textContent = "Please select today's date or a future date.";
    return;
}
const reservation = {
    equipment: equipment.value,
    date: date.value,
    time: time.value
};

let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

reservations.push(reservation);

localStorage.setItem("reservations", JSON.stringify(reservations));

displayReservations();
updateAvailableTimes();

    message.textContent = "Reservation confirmed.";
});

function displayReservations() {
    const tableBody = document.getElementById("reservationTableBody");

    tableBody.innerHTML = "";

    const reservations =
        JSON.parse(localStorage.getItem("reservations")) || [];

    reservations.forEach(function (reservation) {
        const row = tableBody.insertRow();

        const selectCell = row.insertCell();
        const equipmentCell = row.insertCell();
        const dateCell = row.insertCell();
        const timeCell = row.insertCell();

        selectCell.innerHTML = '<input type="checkbox">';
        equipmentCell.textContent = reservation.equipment;
        dateCell.textContent = reservation.date;
        timeCell.textContent = reservation.time;
    });
}
deleteButton.addEventListener("click", function () {

    let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

    const checkboxes = document.querySelectorAll("#reservationTableBody input[type='checkbox']");

    reservations = reservations.filter((reservation, index) => !checkboxes[index].checked);

    localStorage.setItem("reservations", JSON.stringify(reservations));

    displayReservations();
    updateAvailableTimes();

});
displayReservations();

function updateAvailableTimes() {
    const selectedEquipment = equipment.value;
    const selectedDate = date.value;

    const reservations =
        JSON.parse(localStorage.getItem("reservations")) || [];

    const timeOptions = time.querySelectorAll("option");

    timeOptions.forEach(function (option) {
        option.disabled = false;

        if (option.value === "") {
            return;
        }

        const isReserved = reservations.some(function (reservation) {
            return (
                reservation.equipment === selectedEquipment &&
                reservation.date === selectedDate &&
                reservation.time === option.value
            );
        });

        if (isReserved) {
            option.disabled = true;
        }
    });

    time.value = "";
}

equipment.addEventListener("change", updateAvailableTimes);
date.addEventListener("change", updateAvailableTimes);

