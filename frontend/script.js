const API = "http://localhost:5000/api";

async function addProperty() {
    const property = {
        title: document.getElementById("title").value,
        location: document.getElementById("location").value,
        price: Number(document.getElementById("price").value),
        description: document.getElementById("description").value
    };

    const response = await fetch(API + "/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(property)
    });

    if (!response.ok) {
        alert("Could not add property");
        return;
    }

    alert("Property added successfully");
    getProperties();
}

async function getProperties() {
    const response = await fetch(API + "/properties");
    const data = await response.json();
    const container = document.getElementById("properties");
    container.innerHTML = "";

    data.forEach(p => {
        const card = document.createElement("div");
        card.className = "property";

        [p.title, p.location, "Rs. " + p.price,
         p.description, "ID: " + p._id].forEach(value => {
            const line = document.createElement("p");
            line.textContent = value;
            card.appendChild(line);
        });

        container.appendChild(card);
    });
}

async function sendEnquiry() {
    const enquiry = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        propertyId: document.getElementById("propertyId").value
    };

    const response = await fetch(API + "/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry)
    });

    if (response.ok) {
        alert("Enquiry sent successfully");
    } else {
        alert("Could not send enquiry");
    }
}
