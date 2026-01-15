const apiKey = "bae2edfb51823748af13e5df3cef6ea9";

function getWeather() {
    const city = encodeURIComponent(document.getElementById("city").value);


    if (city === "") {
        alert("Please enter city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("weather").innerHTML = `
                <h2>${data.name}</h2>
                <p>🌡 Temperature: ${data.main.temp} °C</p>
                <p>☁ Weather: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
            `;
        })
        .catch(() => {
            document.getElementById("weather").innerHTML = "<p>City not found</p>";
        });
}
