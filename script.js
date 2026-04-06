const container = document.getElementById("parkingContainer");

// Create 12 parking slots
let slots = [];

for (let i = 1; i <= 12; i++) {
  slots.push({
    id: i,
    status: Math.random() > 0.5 ? "available" : "booked"
  });
}

// Display slots
function displaySlots() {
  container.innerHTML = "";

  slots.forEach(slot => {
    const div = document.createElement("div");
    div.className = `slot ${slot.status}`;
    div.innerText = "Slot " + slot.id;

    // Click to toggle status
    div.onclick = () => {
      slot.status = slot.status === "available" ? "booked" : "available";
      displaySlots();
    };

    container.appendChild(div);
  });
}

displaySlots();