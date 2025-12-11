document.getElementById("wishForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const wish = document.getElementById("wish").value;
    const delivery = document.getElementById("delivery").value;

    let time = "";

    if (delivery === "standard") {
        time = "3–5 days (depending on chimney traffic)";
    } else {
        time = "1 day (powered by the reindeer express team!)";
    }

    document.getElementById("confirmation").innerText =
        `Ho ho ho, ${name}! Santa received your wish: "${wish}" 🎁 Delivery time: ${time}.`;
});
