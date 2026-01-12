document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload

    // Get form values
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const guests = parseInt(document.getElementById("guests").value);
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!name || !phone || !guests || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    // Determine table type
    let tableType = "";
    if (guests <= 2) tableType = "2-Seater";
    else if (guests <= 4) tableType = "4-Seater";
    else tableType = "6-Seater";

    // Get existing bookings
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Check for conflicts
    const conflict = bookings.find(
        b => b.date === date && b.time === time && b.tableType === tableType
    );

    if (conflict) {
        alert("Sorry! No table available for selected time.");
        return;
    }

    // Create booking
    const booking = {
        id: Date.now(),
        name,
        phone,
        guests,
        date,
        time,
        tableType
    };

    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.setItem("currentBooking", JSON.stringify(booking));

    // Redirect to confirmation page
    window.location.href = "confirm.html";
});
