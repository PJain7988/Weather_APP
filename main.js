const searchForm = document.getElementById("searchform");
const btnSearch = document.getElementById("btnsearch");
const cityInput = document.getElementById("cityinput");
const container = document.getElementById("container");

searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent the page from reloading
  fetchWeather();
});

async function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  // Show loading state
  const originalBtnText = btnSearch.innerHTML;
  btnSearch.innerHTML = `<i class="bi bi-hourglass-split"></i>`;
  btnSearch.disabled = true;

  try {
    const apiKey = "cf73d38d029b5b594a52f8399a2f992f";
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      container.innerHTML = `<div class="error-message"><i class="bi bi-exclamation-circle-fill"></i> City not found! Please try again.</div>`;
      return;
    }

    displayWeather(data);
  } catch (error) {
    container.innerHTML = `<div class="error-message"><i class="bi bi-exclamation-triangle-fill"></i> Error fetching weather data.</div>`;
    console.error(error);
  } finally {
    btnSearch.innerHTML = originalBtnText;
    btnSearch.disabled = false;
  }
}

function displayWeather(data) {
  const { name, sys, main, weather, wind, visibility } = data;

  container.innerHTML = `
    <div class="weather-box">
      <div class="location-header">
        <i class="bi bi-geo-alt-fill" style="color: #ef4444; font-size: 1.5rem;"></i>
        <h2>${name}, ${sys.country}</h2>
      </div>
      
      <div class="main-weather">
        <div class="temp">${Math.round(main.temp)}°C</div>
        <div class="condition">
          <img src="https://openweathermap.org/img/wn/${weather[0].icon}.png" alt="weather icon" />
          ${weather[0].description}
        </div>
        <div class="feels-like">Feels like ${Math.round(main.feels_like)}°C</div>
      </div>

      <div class="details-grid">
        <div class="detail-card">
          <div class="detail-icon humidity">
            <i class="bi bi-droplet-fill"></i>
          </div>
          <div class="detail-info">
            <span class="label">Humidity</span>
            <span class="value">${main.humidity}%</span>
          </div>
        </div>
        
        <div class="detail-card">
          <div class="detail-icon wind">
            <i class="bi bi-wind"></i>
          </div>
          <div class="detail-info">
            <span class="label">Wind Speed</span>
            <span class="value">${wind.speed} m/s</span>
          </div>
        </div>
        
        <div class="detail-card">
          <div class="detail-icon pressure">
            <i class="bi bi-speedometer2"></i>
          </div>
          <div class="detail-info">
            <span class="label">Pressure</span>
            <span class="value">${main.pressure} hPa</span>
          </div>
        </div>
        
        <div class="detail-card">
          <div class="detail-icon visibility">
            <i class="bi bi-eye-fill"></i>
          </div>
          <div class="detail-info">
            <span class="label">Visibility</span>
            <span class="value">${(visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
