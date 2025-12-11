let map;

document.getElementById("searchBtn").addEventListener("click", () => {
    const ip = document.getElementById("ipInput").value;
    if (ip.trim() === "") {
        alert("Please enter an IP address");
        return;
    }

    getIPDetails(ip);
});

async function getIPDetails(ip) {
    const url = `https://ipapi.co/${ip}/json/`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
        document.getElementById("info").innerHTML = `<p>Invalid IP Address</p>`;
        return;
    }

    displayInfo(data);
    showMap(data.latitude, data.longitude);
}

function displayInfo(data) {
    document.getElementById("info").innerHTML = `
        <p><strong>IP:</strong> ${data.ip}</p>
        <p><strong>City:</strong> ${data.city}</p>
        <p><strong>Region:</strong> ${data.region}</p>
        <p><strong>Country:</strong> ${data.country_name}</p>
        <p><strong>ISP:</strong> ${data.org}</p>
        <p><strong>Timezone:</strong> ${data.timezone}</p>
        <p><strong>Latitude:</strong> ${data.latitude}</p>
        <p><strong>Longitude:</strong> ${data.longitude}</p>
    `;
}

function showMap(lat, lon) {
    if (!map) {
        map = L.map("map").setView([lat, lon], 13);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19
        }).addTo(map);
    } else {
        map.setView([lat, lon], 13);
    }

    L.marker([lat, lon]).addTo(map);
}
