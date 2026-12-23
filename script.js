fetch("mock-input.json")
    .then(response => response.json())
    .then(services => {
        console.log("Services Loaded:", services);
    })
    .catch(error => {
        console.log("Error loading services:", error);
    });
    fetch("mock-input.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load services");
        }
        return response.json();
    })
    .then(services => {

        const container = document.querySelector(".service-container");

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

        console.log("24 Services Displayed Successfully!");
    })
    .catch(error => {
        console.log("Error:", error);
    });