async function updateDashboard() {
    try {
        const response = await fetch('https://coingecko.com');
        const data = await response.json();

        if(document.getElementById('total-users')) document.getElementById('total-users').innerText = "1,245";
        if(document.getElementById('vip-users')) document.getElementById('vip-users').innerText = "320";
        if(document.getElementById('signals')) document.getElementById('signals').innerText = "18 Live";
        if(document.getElementById('revenue')) document.getElementById('revenue').innerText = "$" + (data.bitcoin.usd / 10).toFixed(0);

        const liveSignalsEl = document.getElementById('live-signals');
        if (liveSignalsEl) {
            liveSignalsEl.innerHTML = `
                <div style="padding: 10px; background: #f4f4f4; margin-top: 10px; border-radius: 5px; color: #333;">
                    <p style="margin: 5px 0;">🟢 <b>BTC/USD:</b> $${data.bitcoin.usd}</p>
                    <p style="margin: 5px 0;">🔵 <b>ETH/USD:</b> $${data.ethereum.usd}</p>
                </div>
            `;
        }
    } catch (error) {
        console.log("डेटा लोड हुन सकेन:", error);
    }
}

window.onload = updateDashboard;
setInterval(updateDashboard, 10000);
