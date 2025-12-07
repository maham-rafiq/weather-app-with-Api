const input = document.getElementById("city");
const resultDiv = document.getElementById("result");

// Fetch weather data
async function getWeather() {
  const city = input.value.trim();
  resultDiv.innerHTML = ""; // Clear previous result

  if (!city) {
    resultDiv.innerHTML = "Please enter a city name!";
    return;
  }

  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await response.json();
    const current = data.current_condition[0];

    resultDiv.innerHTML = `
      <h3>${city}</h3>
      <p>Temperature: ${current.temp_C}°C</p>
      <p>Weather: ${current.weatherDesc[0].value}</p>
      <p>Humidity: ${current.humidity}%</p>
      <p>Wind Speed: ${current.windspeedKmph} km/h</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "City not found!";
  }
}

// Enter key support
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    getWeather();
  }
});