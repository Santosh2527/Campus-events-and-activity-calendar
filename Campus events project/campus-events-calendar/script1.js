// This file contains the JavaScript code that adds interactivity to the campus events and activity calendar.

const events = [
    {
        id: 1,
        title: "Tech Fest 2023",
        date: "2023-10-15",
        description: "Join us for a day of tech talks and workshops.",
        location: "Main Auditorium"
    },
    {
        id: 2,
        title: "Sports Day",
        date: "2023-10-20",
        description: "Participate in various sports and activities.",
        location: "Sports Complex"
    },
    {
        id: 3,
        title: "Cultural Night",
        date: "2023-10-25",
        description: "Experience the diverse cultures of our campus.",
        location: "Open Ground"
    }
];

function displayEvents() {
    const eventsContainer = document.getElementById('events-container');
    eventsContainer.innerHTML = '';

    events.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.classList.add('event-card');
        eventCard.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p>${event.description}</p>
        `;
        eventsContainer.appendChild(eventCard);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    displayEvents();
});