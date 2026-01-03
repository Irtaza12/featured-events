const events = [
  {
    name: "Tech Conference 2026",
    date: "January 15, 2026",
    time: "10:00 AM",
    location: "Dynamics360, Gulberg Greens, Islamabad, Pakistan.  ",
    description: "A conference covering the latest trends in technology."
  },
  {
    name: "Startup Networking Meetup",
    date: "April 5, 2026",
    time: "6:00 PM",
    location: "Islamabad",
    description: "Connect with startup founders and investors."
  },
  {
    name: "AI & ML Workshop",
    date: "April 20, 2026",
    time: "11:00 AM",
    location: "Islamabad",
    description: "Hands-on workshop on Artificial Intelligence."
  },
  {
    name: "Digital Marketing Seminar",
    date: "May 10, 2026",
    time: "3:00 PM",
    location: "Online",
    description: "Learn modern digital marketing strategies."
  },
  {
  name: "Cloud Computing Bootcamp",
  date: "June 2, 2026",
  time: "9:00 AM",
  location: "Karachi",
  description: "An intensive bootcamp covering AWS, Azure, and cloud deployment fundamentals."
},
{
  name: "Cybersecurity Awareness Seminar",
  date: "June 18, 2026",
  time: "2:00 PM",
  location: "Online",
  description: "Learn how to protect systems and data from modern cyber threats and attacks."
}
];

const eventsContainer = document.getElementById("eventsContainer");
const searchInput = document.getElementById("searchInput");

function displayEvents(eventList) {
  eventsContainer.innerHTML = "";

  eventList.forEach(event => {
    const eventCard = `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card event-card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${event.name}</h5>
            <p class="card-text">
              <strong>Date:</strong> ${event.date}<br/>
              <strong>Time:</strong> ${event.time}<br/>
              <strong>Location:</strong> ${event.location}
            </p>
            <p class="card-text">${event.description}</p>
            <button class="btn btn-primary w-100">Register</button>
          </div>
        </div>
      </div>
    `;
    eventsContainer.innerHTML += eventCard;
  });
}

// Initial Load
displayEvents(events);

// 🔍 Search Filter
searchInput.addEventListener("keyup", () => {
  const searchValue = searchInput.value.toLowerCase();
  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchValue)
  );
  displayEvents(filteredEvents);
});
