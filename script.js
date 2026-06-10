const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

let events = [
  {
    name: "Tech Conference",
    date: "2025-12-10",
    description: "Technology event"
  },
  {
    name: "Music Festival",
    date: "2025-08-15",
    description: "Live music show"
  },
  {
    name: "Past Event",
    date: "2024-01-01",
    description: "Old event"
  }
];

function displayEvents(filteredEvents = events) {
  eventList.innerHTML = "";

  filteredEvents.forEach((event, index) => {

    const today = new Date().toISOString().split("T")[0];
    const isPast = event.date < today;

    const card = document.createElement("div");
    card.classList.add("event-card");
    card.classList.add(isPast ? "past" : "upcoming");

    card.innerHTML = `
      <h3>${event.name}</h3>
      <p><strong>Date:</strong> ${event.date}</p>
      <p>${event.description}</p>

      <button class="delete-btn" onclick="deleteEvent(${index})">
        Delete
      </button>
    `;

    eventList.appendChild(card);
  });
}

function deleteEvent(index) {
  events.splice(index, 1);
  displayEvents();
}

eventForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const name = document.getElementById("eventName").value.trim();
  const date = document.getElementById("eventDate").value;
  const description = document.getElementById("eventDescription").value.trim();

  if (name === "" || date === "" || description === "") {
    warning.textContent = "All fields are required!";
    return;
  }

  warning.textContent = "";

  events.push({
    name,
    date,
    description
  });

  events.sort((a, b) =>
    new Date(a.date) - new Date(b.date)
  );

  displayEvents();

  eventForm.reset();
});

searchInput.addEventListener("keyup", function () {

  const searchValue = searchInput.value.toLowerCase();

  const filtered = events.filter(event =>
    event.name.toLowerCase().includes(searchValue) ||
    event.date.includes(searchValue)
  );

  displayEvents(filtered);
});

events.sort((a, b) =>
  new Date(a.date) - new Date(b.date)
);

displayEvents();