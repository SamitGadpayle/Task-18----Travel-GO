// ===== Travel Packages Data =====

const packages = [

    {
        id: 1,
        destination: "Goa",
        duration: "3 Days / 2 Nights",
        price: 5999,
        description: "Enjoy beaches and nightlife.",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
    },

    {
        id: 2,
        destination: "Manali",
        duration: "5 Days / 4 Nights",
        price: 9999,
        description: "Explore mountains and valleys.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800"
    },

    {
        id: 3,
        destination: "Jaipur",
        duration: "4 Days / 3 Nights",
        price: 7999,
        description: "Discover royal forts and palaces.",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800"
    },

    {
        id: 4,
        destination: "Kerala",
        duration: "6 Days / 5 Nights",
        price: 12999,
        description: "Experience backwaters and greenery.",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800"
    },

    {
        id: 5,
        destination: "Agra",
        duration: "2 Days / 1 Night",
        price: 3999,
        description: "Visit the magnificent Taj Mahal.",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
    },

    {
        id: 6,
        destination: "Ladakh",
        duration: "7 Days / 6 Nights",
        price: 18999,
        description: "Explore scenic roads and landscapes.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
    }

];

// ===== DOM Elements =====

const packageList =
    document.getElementById("packageList");

const destinationList =
    document.getElementById("destinationList");

const bookingModal =
    document.getElementById("bookingModal");

const detailsModal =
    document.getElementById("detailsModal");

const bookingForm =
    document.getElementById("bookingForm");

const reservationList =
    document.getElementById("reservationList");

const travelersInput =
    document.getElementById("travelers");

const travelDateInput =
    document.getElementById("travelDate");

// ===== Local Storage =====

let reservations = JSON.parse(
    localStorage.getItem("travelReservations")
) || [];

let selectedPackage = null;

let editingId = null;

// ===== Save Reservations =====

function saveReservations() {

    localStorage.setItem(
        "travelReservations",
        JSON.stringify(reservations)
    );

}

// ===== Format Currency =====

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}

// ===== Set Minimum Booking Date =====

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

travelDateInput.min = getToday();

// ===== Display Destinations =====

function displayDestinations() {

    destinationList.innerHTML = "";

    packages.forEach(trip => {

        destinationList.innerHTML += `

            <div class="destination-card"
                 onclick="filterDestination(${trip.id})">

                <img src="${trip.image}"
                     alt="${trip.destination}">

                <div class="destination-name">
                    ${trip.destination}
                </div>

            </div>

        `;

    });

}

// ===== Display Packages =====

function displayPackages(data) {

    packageList.innerHTML = "";

    if (data.length === 0) {

        packageList.innerHTML = `

            <p class="empty-message">
                No travel packages found.
            </p>

        `;

        return;

    }

    data.forEach(trip => {

        packageList.innerHTML += `

            <div class="package-card">

                <img src="${trip.image}"
                     alt="${trip.destination}">

                <div class="package-info">

                    <h3>${trip.destination}</h3>

                    <p>
                        <i class="fa-regular fa-clock"></i>
                        ${trip.duration}
                    </p>

                    <p>${trip.description}</p>

                    <div class="price">
                        ${formatPrice(trip.price)}
                    </div>

                    <p>Price per person</p>

                    <button class="btn"
                        onclick="openBooking(${trip.id})">

                        <i class="fa-solid fa-ticket"></i>
                        Book Now

                    </button>

                </div>

            </div>

        `;

    });

}

// ===== Search Trips =====

function searchTrips() {

    const search = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const filtered = packages.filter(trip =>

        trip.destination
            .toLowerCase()
            .includes(search)

    );

    displayPackages(filtered);

    document.getElementById("packages")
        .scrollIntoView({
            behavior: "smooth"
        });

}

// ===== Search While Typing =====

document.getElementById("searchInput")
    .addEventListener("input", function() {

        const search = this.value
            .trim()
            .toLowerCase();

        const filtered = packages.filter(trip =>

            trip.destination
                .toLowerCase()
                .includes(search)

        );

        displayPackages(filtered);

    });

// ===== Search on Enter =====

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchTrips();

        }

    });

// ===== Filter Destination =====

function filterDestination(id) {

    const trip = packages.find(
        item => item.id === id
    );

    document.getElementById("searchInput")
        .value = trip.destination;

    searchTrips();

}

// ===== Open Booking Form =====

function openBooking(id) {

    selectedPackage = packages.find(
        trip => trip.id === id
    );

    if (!selectedPackage) return;

    editingId = null;

    bookingForm.reset();

    travelDateInput.min = getToday();

    document.getElementById("bookingDestination")
        .value = selectedPackage.destination;

    travelersInput.value = 1;

    updateTotal();

    bookingModal.style.display = "block";

}

// ===== Close Booking Modal =====

function closeModal() {

    bookingModal.style.display = "none";

    bookingForm.reset();

    editingId = null;

    selectedPackage = null;

}

// ===== Calculate Total Price =====

function updateTotal() {

    if (!selectedPackage) return;

    const count = Number(travelersInput.value);

    const total = selectedPackage.price * count;

    document.getElementById("totalPrice")
        .value = formatPrice(total);

}

travelersInput.addEventListener(
    "input",
    updateTotal
);

// ===== Confirm Booking =====

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!selectedPackage) return;

    const name = document
        .getElementById("customerName")
        .value.trim();

    const email = document
        .getElementById("customerEmail")
        .value.trim();

    const phone = document
        .getElementById("customerPhone")
        .value.trim();

    const date = travelDateInput.value;

    const travelers = Number(
        travelersInput.value
    );

    if (!name || date < getToday()) {

        alert("Enter valid booking details.");

        return;

    }

    const booking = {

        id: editingId || (
            "TR" + Date.now()
        ),

        packageId: selectedPackage.id,

        name: name,

        email: email,

        phone: phone,

        destination: selectedPackage.destination,

        date: date,

        travelers: travelers,

        price: selectedPackage.price,

        total: selectedPackage.price * travelers,

        status: "Confirmed"

    };

    if (editingId) {

        const index = reservations.findIndex(
            item => item.id === editingId
        );

        reservations[index] = booking;

        alert("Reservation updated successfully!");

    } else {

        reservations.push(booking);

        alert("Booking confirmed successfully!");

    }

    saveReservations();

    displayReservations();

    closeModal();

    document.getElementById("reservations")
        .scrollIntoView({
            behavior: "smooth"
        });

});

// ===== Display Reservations =====

function displayReservations() {

    reservationList.innerHTML = "";

    if (reservations.length === 0) {

        reservationList.innerHTML = `

            <tr>

                <td colspan="8">
                    No reservations found.
                </td>

            </tr>

        `;

        return;

    }

    reservations.forEach(booking => {

        reservationList.innerHTML += `

            <tr>

                <td>${booking.id}</td>

                <td>${escapeHTML(booking.name)}</td>

                <td>${booking.destination}</td>

                <td>${booking.date}</td>

                <td>${booking.travelers}</td>

                <td>${formatPrice(booking.total)}</td>

                <td class="status">
                    ${booking.status}
                </td>

                <td>

                    <button class="action-btn view-btn"
                        onclick="viewBooking('${booking.id}')">
                        View
                    </button>

                    <button class="action-btn edit-btn"
                        onclick="editBooking('${booking.id}')">
                        Edit
                    </button>

                    <button class="action-btn cancel-btn"
                        onclick="cancelBooking('${booking.id}')">
                        Cancel
                    </button>

                </td>

            </tr>

        `;

    });

}

// ===== Escape User Input =====

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = String(value);

    return element.innerHTML;

}

// ===== View Booking Details =====

function viewBooking(id) {

    const booking = reservations.find(
        item => item.id === id
    );

    if (!booking) return;

    document.getElementById("detailsContent")
        .innerHTML = `

            <p>
                <strong>Booking ID:</strong>
                ${booking.id}
            </p>

            <p>
                <strong>Customer Name:</strong>
                ${escapeHTML(booking.name)}
            </p>

            <p>
                <strong>Email:</strong>
                ${escapeHTML(booking.email)}
            </p>

            <p>
                <strong>Phone:</strong>
                ${escapeHTML(booking.phone)}
            </p>

            <p>
                <strong>Destination:</strong>
                ${booking.destination}
            </p>

            <p>
                <strong>Travel Date:</strong>
                ${booking.date}
            </p>

            <p>
                <strong>Travelers:</strong>
                ${booking.travelers}
            </p>

            <p>
                <strong>Price Per Person:</strong>
                ${formatPrice(booking.price)}
            </p>

            <p>
                <strong>Total Price:</strong>
                ${formatPrice(booking.total)}
            </p>

            <p>
                <strong>Status:</strong>
                ${booking.status}
            </p>

        `;

    detailsModal.style.display = "block";

}

// ===== Close Details =====

function closeDetails() {

    detailsModal.style.display = "none";

}

// ===== Edit Reservation =====

function editBooking(id) {

    const booking = reservations.find(
        item => item.id === id
    );

    if (!booking) return;

    selectedPackage = packages.find(
        trip => trip.id === booking.packageId
    );

    if (!selectedPackage) return;

    editingId = id;

    document.getElementById("customerName")
        .value = booking.name;

    document.getElementById("customerEmail")
        .value = booking.email;

    document.getElementById("customerPhone")
        .value = booking.phone;

    document.getElementById("bookingDestination")
        .value = booking.destination;

    travelDateInput.value = booking.date;

    travelersInput.value = booking.travelers;

    updateTotal();

    bookingModal.style.display = "block";

}

// ===== Cancel Reservation =====

function cancelBooking(id) {

    const confirmed = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    reservations = reservations.filter(
        booking => booking.id !== id
    );

    saveReservations();

    displayReservations();

    alert("Reservation cancelled successfully!");

}

// ===== Close Modal on Outside Click =====

window.addEventListener("click", function(event) {

    if (event.target === bookingModal) {

        closeModal();

    }

    if (event.target === detailsModal) {

        closeDetails();

    }

});

// ===== Close Modal Using Escape Key =====

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModal();

        closeDetails();

    }

});

// ===== Initialize Website =====

displayDestinations();

displayPackages(packages);

displayReservations();