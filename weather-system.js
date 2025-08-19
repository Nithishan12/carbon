document.addEventListener("DOMContentLoaded", () => {
  const API_KEY = "42301bdcfc8608a8353c6ea67e6494b4";
  const city = "Kuala Lumpur"; // you can change or make this dynamic

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    })
    .then(data => {
      document.getElementById("weather-location").textContent = data.name;
      document.getElementById("weather-description").textContent = data.weather[0].description;
      document.getElementById("weather-temp").textContent = `${data.main.temp}°C`;
      document.getElementById("weather-icon").innerHTML =
        `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">`;
    })
    .catch(error => {
      console.error("Error fetching weather:", error);
      document.getElementById("weather-location").textContent = "⚠️ Weather unavailable";
    });
});
