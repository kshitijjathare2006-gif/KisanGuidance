document.getElementById('getAdviceBtn').addEventListener('click', function() {
    const crop = document.getElementById('cropSelect').value;
    const resultCard = document.getElementById('resultCard');
    const statusIcon = document.getElementById('statusIcon');
    const recommendationText = document.getElementById('recommendationText');
    const reasonList = document.getElementById('reasonList');

    // Show the card
    resultCard.classList.remove('hidden');
    recommendationText.innerText = "Analyzing weather and markets...";
    reasonList.innerHTML = "";
    statusIcon.innerText = "⏳";

    // Simulate a network delay (like calling a Python backend)
    setTimeout(() => {
        if (crop === 'tomatoes') {
            statusIcon.innerText = "🟢";
            resultCard.style.borderLeftColor = "#4caf50";
            recommendationText.innerText = "Harvest Tomorrow. Sell at Main City Mandi.";
            reasonList.innerHTML = `
                <li>🌧️ Heavy rain expected in 3 days.</li>
                <li>📈 City Mandi is paying ₹150 more per quintal today.</li>
                <li>🚚 Transport costs are offset by the higher market price.</li>
            `;
        } else if (crop === 'onions') {
            statusIcon.innerText = "🟡";
            resultCard.style.borderLeftColor = "#ffeb3b";
            recommendationText.innerText = "Hold harvest. Store in dry place if already picked.";
            reasonList.innerHTML = `
                <li>☀️ Weather is stable and dry.</li>
                <li>📉 Local prices are currently down by 10%.</li>
                <li>⏳ Wait 4-5 days for prices to stabilize before selling.</li>
            `;
        } else {
            statusIcon.innerText = "⚠️";
            resultCard.style.borderLeftColor = "#f44336";
            recommendationText.innerText = "High Spoilage Risk in Transit.";
            reasonList.innerHTML = `
                <li>🌡️ High temperatures today will cause 20% spoilage.</li>
                <li>💡 Action: Harvest early morning (4 AM) to reduce field heat.</li>
            `;
        }
    }, 1500); // 1.5 second simulated delay
});