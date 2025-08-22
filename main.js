
const eventData = [
  {
    title: "Adoption Drive – Central Park",
    date: "August 10, 2025",
    location: "Pune"
  },
  {
    title: "Free Vaccination Camp",
    date: "August 25, 2025",
    location: "Happy Paws Shelter"
  },
  {
    title: "Awareness Walk for Animal Welfare",
    date: "September 5, 2025",
    location: "Community Ground"
  }
];

const eventList = document.getElementById("event-list");

if (eventList) {
  eventData.forEach(event => {
    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
      <h3>${event.title}</h3>
      <p><strong>Date:</strong> ${event.date}</p>
      <p><strong>Location:</strong> ${event.location}</p>
    `;

    eventList.appendChild(card);
  });
}


const donationForm = document.getElementById("donationForm");

if (donationForm) {
  donationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = donationForm.querySelector("input[type='text']").value;
    const amount = donationForm.querySelector("input[type='number']").value;

    alert(`Thank you, ${name || "Friend"}! 🎉
Your donation of ₹${amount} will help save lives 🐶🐱`);

    donationForm.reset();
  });
}
function startPairedSlideshow(containerId, interval = 4000) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const pairs = container.querySelectorAll(".slide-pair");
  let current = 0;

  function showPair(index) {
    pairs.forEach((pair, i) => {
      pair.classList.toggle("active", i === index);
    });
  }

  showPair(current);

  setInterval(() => {
    current = (current + 1) % pairs.length;
    showPair(current);
  }, interval);
}

startPairedSlideshow("pairedSlideshow", 4000);
