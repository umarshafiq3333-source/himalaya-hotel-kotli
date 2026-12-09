
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const phone = document.getElementById("guestPhone").value;
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const guests = document.getElementById("guests").value;

    if (checkOut <= checkIn) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    const message =
        "Hotel Booking Enquiry%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Check-in: " + checkIn + "%0A" +
        "Check-out: " + checkOut + "%0A" +
        "Guests: " + encodeURIComponent(guests);

    const whatsappURL =
        "https://wa.me/923405137629?text=" + message;

    window.open(whatsappURL, "_blank");
});
