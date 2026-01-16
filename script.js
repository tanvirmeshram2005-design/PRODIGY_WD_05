const apiKey = "YOUR_ACTUAL_API_KEY_HERE";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const weatherIcon = document.querySelector("#weather-icon");
const weatherInfo = document.querySelector("#weather-info");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            alert("City not found. Please try again.");
        } else {
            const data = await response.json();

            // Updating HTML elements
            document.querySelector("#city-name").innerHTML = data.name;
            document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
            document.querySelector("#wind").innerHTML = data.wind.speed + " km/h";

            // Update icon using OpenWeatherMap's icon codes
            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            // Show the weather display
            weatherInfo.style.display = "block";
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

// Click Event for Search Button
searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});

// "Enter" Key Support
searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});

// OPTIONAL: Get weather by user location automatically on page load
window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
                .then(res => res.json())
                .then(data => {
                    checkWeather(data.name);
                });
        });
    }
};