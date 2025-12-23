const tripForm = document.getElementById("tripForm");
const tripList = document.getElementById("tripList");
const mapFrame = document.getElementById("mapFrame");

tripForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const notes = document.getElementById("notes").value;

    const food = Number(document.getElementById("food").value);
    const hotel = Number(document.getElementById("hotel").value);
    const travel = Number(document.getElementById("travel").value);

    const totalBudget = food + hotel + travel;

    // Google Maps Embed
    mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(destination)}&output=embed`;

    // Trip Card
    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${destination}</strong><br>
        📅 ${date}<br>
        📝 ${notes}<br><br>

        💰 <strong>Budget Breakdown</strong><br>
        🍔 Food: ${food}<br>
        🏨 Hotel: ${hotel}<br>
        🚕 Travel: ${travel}<br>
        <strong>💵 Total: ${totalBudget}</strong>

        <span class="delete">❌</span>
    `;

    li.querySelector(".delete").addEventListener("click", () => {
        li.remove();
    });

    tripList.appendChild(li);
    tripForm.reset();
});
