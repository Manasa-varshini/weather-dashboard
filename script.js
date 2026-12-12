const input = document.getElementById('cityInput');
const button = document.getElementById('searchBtn');
const result = document.getElementById('result');

button.addEventListener("click", getWeather);

async function getWeather() {
    const city = input.value.trim();
    if (!city) {
        result.textContent = "Please enter a city name";
        return;
    }

    try {
        result.textContent = "Loading...";

        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            result.textContent = "City not found.";
            return;
        }
        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const temp = weatherData.current.temperature_2m;
        const wind = weatherData.current.wind_speed_10m;

        result.innerHTML = `
          <strong>${name}, ${country}</strong><br>
          🌡️ ${temp} °C<br>
          💨 ${wind} km/h
        `;
    } catch (error) {
        result.textContent = "Something went wrong. Check your internet and try again.";
        console.error(error);
    }
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") getWeather();
    });
}