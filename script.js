// TASK 01 - Load Services
fetch("http://localhost:3000/services")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load services");
        }
        return response.json();
    })
    .then(services => {
        const container = document.querySelector(".service-container");

        if (!container) return;

        container.innerHTML = "";

        services.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";

            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>Service ID: ${service.service_id}</p>
                <p>Duration: ${service.duration_min} minutes</p>
                <p>Price: ₹${service.price}</p>
                <p>Available Slot: ${service.available_slot}</p>
            `;

            container.appendChild(card);
        });

        console.log("Services Loaded Successfully!");
    })
    .catch(error => {
        console.log("Error loading services:", error);
    });


// TASK 02 - Booking Form
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) {
        console.error("Booking form not found!");
        return;
    }

    bookingForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const customerName = document.getElementById("customerName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const bookingDate = document.getElementById("bookingDate").value;
        const address = document.getElementById("address").value.trim();

        const bookingMessage = document.getElementById("bookingMessage");

        if (!customerName || !email || !phone || !service || !bookingDate || !address) {
            bookingMessage.style.color = "red";
            bookingMessage.textContent = "Please fill in all fields.";
            return;
        }

        const today = new Date().toISOString().split("T")[0];

        if (bookingDate < today) {
            bookingMessage.style.color = "red";
            bookingMessage.textContent = "Please select a valid future date.";
            return;
        }

        const bookingData = {
            customerName,
            email,
            phone,
            service,
            bookingDate,
            address
        };

        try {
            const response = await fetch(const response = await fetch("https://service-hub-api-7vsh.onrender.com/bookings",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                throw new Error("Booking could not be saved");
            }

            bookingMessage.style.color = "green";
            bookingMessage.textContent =
                "Booking submitted successfully! Thank you, " + customerName + ".";

            bookingForm.reset();

        } catch (error) {
            bookingMessage.style.color = "red";
            bookingMessage.textContent = "Booking failed. Please try again.";
            console.error("Booking error:", error);
        }
    });
});
