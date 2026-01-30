
// Latest Exchange Rates
// https://v6.exchangerate-api.com/v6/846f13696875582919c3bd7c/latest/USD
// KeyboardEvent;846f13696875582919c3bd7c

// dashboard-view
// https://date.nager.at/api/v3/AvailableCountries
// https://restcountries.com/v3.1/alpha/US

// holidays-view
// https://date.nager.at/api/v3/PublicHolidays/2026/EG

// events-view
// https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=New York&countryCode=US&size=20
// key: VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y

// weather-view
// https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.006&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto

// long-weekends-view
// https://date.nager.at/api/v3/LongWeekend/2026/EG

// currency-view
// https://v6.exchangerate-api.com/v6/YOUR_KEY/latest/USD
// https://v6.exchangerate-api.com/v6/YOUR_KEY/pair/USD/EGP/100

// sun-times-view
// https://api.sunrise-sunset.org/json?lat=40.7128&lng=-74.006&date=2026-01-25&formatted=0

// my-plans-view
// https://flagcdn.com/w40/ar.png

// loading-overlay
// toast-container
// modal-overlay
// modal-body

// api 
/*
1-https://date.nager.at/api/v3/AvailableCountries


Open-Meteo API - Weather
2-https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=
-74.006&current=temperature_2m,relative_humidity_2m,apparent_temperature
,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_
2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,
temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset
,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_
direction_10m_dominant&timezone=auto

Ticketmaster API - Events
3-https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=New York&countryCode=US&size=20


Sunrise-Sunset API
4-https://api.sunrise-sunset.org/json?lat=40.7128&lng=-74.006&date=2026-01-25&formatted=0


FlagCDN - Country Flags
5-https://flagcdn.com/w40/ar.png


6-https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=New York&countryCode=US&size=20
key-VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y
*/ 






const clearSelectionBtn = document.getElementById("clear-selection-btn");
const selectedDestination = document.getElementById("selected-destination-all");

const countryInfoSection  = document.getElementById("dashboard-country-info");
const holidaysContent = document.getElementById("holidays-content");
const eventsGrid  = document.getElementById("events-content");
const weatherLayout  = document.getElementById("weather-content");
const lwGrid  = document.getElementById("lw-content");
const popularCurrencies  = document.getElementById("popular-currencies");
const sunTimesLayout  = document.getElementById("sun-times-content");

const viewPtn = document.querySelector(".view-header-selectio");
const view = document.querySelectorAll(".view");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const navItems = document.querySelectorAll(".nav-item");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const views = document.querySelectorAll(".view");
const selectedFlagOne = document.querySelector(".selected-flag-one");

const viewHeaderSelection = document.querySelector(".view-header-selection");
const viewHeaderSelectionTwo = document.getElementById("view-header-selection-two");
const viewHeaderSelectionThree = document.getElementById("view-header-selection-three");
const viewHeaderSelectionFour = document.getElementById("view-header-selection-four");
const viewHeaderSelectionFive = document.getElementById("view-header-selection-five");


// three Inputs
const globalCountry = document.getElementById("global-country");
const globalCity = document.getElementById("global-city");
const globalYear = document.getElementById("global-year");
const exploreBtn = document.getElementById("global-search-btn");

const detailValueOne = document.querySelector(".detail-value-one")
const detailValueTwo = document.querySelector(".detail-value-two")
const detailValueThree = document.querySelector(".detail-value-three")






// Array = loop
const sectionsToClear = [
  viewHeaderSelection,
  viewHeaderSelectionTwo,
  viewHeaderSelectionThree,
  viewHeaderSelectionFour,
  viewHeaderSelectionFive,
  countryInfoSection,
  holidaysContent,
  eventsGrid,
  weatherLayout,
  lwGrid,
  popularCurrencies,
  sunTimesLayout
];





function clearContent() {
  sectionsToClear.forEach(section => {
    section?.replaceChildren(); 
  });
  // clearFilters() 
}



// start open
navItems.forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault(); 
    const viewName = item.dataset.view;
    if (!viewName) return;

    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    views.forEach(view => view.classList.remove("active"));

    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
      targetView.classList.add("active");
    }

    const pageTitle = document.getElementById("page-title");
    pageTitle.textContent = item.innerText.trim();

    sidebar.classList.remove("open");
    document.getElementById("sidebar-overlay")?.classList.add("hidden");
  });
});
mobileMenuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  document.getElementById("sidebar-overlay").classList.toggle("hidden");
});

// end open


const countrySelect = document.getElementById("global-country");
fetch("https://date.nager.at/api/v3/AvailableCountries")
  .then(res => res.json())
  .then(data => {
    data.forEach(country => {
      const option = document.createElement("option");
      option.value = country.countryCode;
      option.textContent = country.name;
      countrySelect.appendChild(option);
    });
  })
  .catch(err => console.error("Error fetching countries:", err));



function renderNewContent(countryCode, countryName, cityName) {
  
  countryCode = countryCode || "";
  countryName = countryName || "";
  cityName = cityName || "";

  selectedDestination.innerHTML = `
  
    <div class="selected-flag">
      <img id="selected-country-flag" src="https://flagcdn.com/w80/${countryCode.toLowerCase()}.png" alt="${countryName}">
    </div>
    <div class="selected-info">
      <span class="selected-country-name" id="selected-country-name">${countryName}</span>
      <span class="selected-city-name" id="selected-city-name">Country</span>
    </div>
    <button class="clear-selection-btn" id="clear-selection-btn">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  const clearBtn = document.getElementById("clear-selection-btn");
  clearBtn?.addEventListener("click", () => {
    selectedDestination.replaceChildren(); 
    clearFilters(); 
  });
}



  
// **************(((((((time))))))))**************
function getLocalTimeFromOffset(offset) {
  const match = offset.match(/UTC([+-]\d{2}):?(\d{2})?/);
  if (!match) return new Date();

  const sign = match[1][0] === "+" ? 1 : -1;
  const hours = parseInt(match[1].slice(1), 10);
  const minutes = match[2] ? parseInt(match[2], 10) : 0;

  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + sign * (hours * 60 + minutes) * 60000);
}


// **************((((((((start fetchCountryInfo))))))))**************
async function fetchCountryInfo(countryCode) {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    const data = await res.json();
    const country = data[0];

    // ===== البيانات الأساسية =====
    const name = country.name.common;
    const officialName = country.name.official;
    const capital = country.capital ? country.capital[0] : "N/A";
    const population = country.population ? country.population.toLocaleString() : "N/A";
    const area = country.area ? country.area.toLocaleString() : "N/A";
    const continent = country.region || "N/A";
    const callingCode = country.idd?.root && country.idd?.suffixes
      ? country.idd.root + country.idd.suffixes[0]
      : "N/A";
    const drivingSide = country.car?.side || "Right";
    const flag = country.flags?.png || "https://via.placeholder.com/160x100?text=No+Flag";

    const currencies = country.currencies 
      ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(", ")
      : "N/A";
    const languages = country.languages 
      ? Object.values(country.languages).join(", ") 
      : "N/A";

    const neighborsHTML = country.borders 
      ? country.borders.map(code => `<span class="extra-tag border-tag">${code}</span>`).join(' ')
      : '<span class="extra-tag">None</span>';

    const timezone = country.timezones && country.timezones.length > 0 ? country.timezones[0] : "UTC";

    // ===== تحديث الـ HTML =====
    countryInfoSection.innerHTML = `
      <div class="dashboard-country-header">
        <img src="${flag}" alt="${name}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
          <h3>${name}</h3>
          <p class="official-name">${officialName}</p>
          <span class="region"><i class="fa-solid fa-location-dot"></i> ${continent}</span>
        </div>
      </div>

      <div class="dashboard-local-time">
        <div class="local-time-display">
          <i class="fa-solid fa-clock"></i>
          <span class="local-time-value" id="country-local-time">--:--:--</span>
          <span class="local-time-zone">${timezone}</span>
        </div>
      </div>

      <div class="dashboard-country-grid">
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-building-columns"></i>
          <span class="label">Capital</span>
          <span class="value">${capital}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-users"></i>
          <span class="label">Population</span>
          <span class="value">${population}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-ruler-combined"></i>
          <span class="label">Area</span>
          <span class="value">${area} km²</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-globe"></i>
          <span class="label">Continent</span>
          <span class="value">${continent}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-phone"></i>
          <span class="label">Calling Code</span>
          <span class="value">${callingCode}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-car"></i>
          <span class="label">Driving Side</span>
          <span class="value">${drivingSide}</span>
        </div>
        <div class="dashboard-country-detail">
          <i class="fa-solid fa-car"></i>
          <span class="label">Driving Side</span>
          <span class="value">${drivingSide}</span>
        </div>
      </div>

      <div class="dashboard-country-extras">
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-coins"></i> Currency</h4>
          <div class="extra-tags">
            <span class="extra-tag">${currencies}</span>
          </div>
        </div>
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-language"></i> Languages</h4>
          <div class="extra-tags">
            <span class="extra-tag">${languages}</span>
          </div>
        </div>
        <div class="dashboard-country-extra">
          <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
          <div class="extra-tags">
            ${neighborsHTML}
          </div>
        </div>
      </div>

      <div class="dashboard-country-actions">
        <a href="https://www.google.com/maps/place/${name}" target="_blank" class="btn-map-link">
          <i class="fa-solid fa-map"></i> View on Google Maps
        </a>
      </div>
    `;

    // ===== تحديث الوقت كل ثانية =====
    const timeEl = document.getElementById("country-local-time");
    setInterval(() => {
      const localTime = getLocalTimeFromOffset(timezone);
      timeEl.textContent = localTime.toLocaleTimeString("en-US", { hour12: true });
    }, 1000);

  } catch (err) {
    console.error("Error fetching country info:", err);
    countryInfoSection.innerHTML = `<p>Failed to load country info.</p>`;
  }
}
// **************((((((((end fetchCountryInfo))))))))**************

// **************((((((((start fetchHolidays))))))))**************
async function fetchHolidays(countryCode, year) {
  try {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`);
    const holidays = await res.json();
    holidaysContent.replaceChildren(); 
    holidays.forEach(holiday => {
      const date = new Date(holiday.date);
      const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const card = document.createElement("div");
      card.className = "holiday-card";
      card.innerHTML = `
        <div class="holiday-card-header">
          <div class="holiday-date-box">
            <span class="day">${date.getDate()}</span>
            <span class="month">${monthNames[date.getMonth()]}</span>
          </div>
          <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
        </div>
        <h3>${holiday.localName}</h3>
        <p class="holiday-name">${holiday.name}</p>
        <div class="holiday-card-footer">
          <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${date.toLocaleDateString('en-US', { weekday: 'long' })}</span>
          <span class="holiday-type-badge">Public</span>
        </div>
      `;
          viewHeaderSelection.innerHTML = `
             <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/eg.png" alt="Egypt" class="selection-flag">
                <span>Egypt</span>
                <span class="selection-year">2026</span>
              </div>
    `
       viewHeaderSelectionTwo.innerHTML = `
             <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/eg.png" alt="Egypt" class="selection-flag">
                <span>Egypt</span>
                <span class="selection-city">• Cairo</span>
              </div>
    `
    ;
      holidaysContent.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching holidays:", err);
  }
}
// **************((((((((end fetchHolidays))))))))**************

// **************((((((((start fetchLongWeekends))))))))**************
async function fetchLongWeekends(countryCode, year) {
  try {
    const res = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`
    );
    const data = await res.json();

    lwGrid.replaceChildren(); 

    data.forEach((lw, index) => {
      const card = document.createElement("div");
      card.className = "lw-card";

      card.innerHTML = `
        <div class="lw-card-header">
          <span class="lw-badge">
            <i class="fa-solid fa-calendar-days"></i> ${lw.days} Days
          </span>
          <button class="holiday-action-btn">
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>

        <h3>Long Weekend ${index + 1}</h3>

        <div class="lw-dates">
          <i class="fa-regular fa-calendar"></i>
          ${lw.startDate} → ${lw.endDate}
        </div>

        <div class="lw-info-box ${lw.needBridgeDay ? "warning" : "success"}">
          <i class="fa-solid ${
            lw.needBridgeDay ? "fa-circle-info" : "fa-circle-check"
          }"></i>
          ${
            lw.needBridgeDay
              ? "تحتاج أخذ يوم إجازة إضافي"
              : "بدون أيام إجازة إضافية"
          }
        </div>
        `
   
      viewHeaderSelectionFour.innerHTML = `
              <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/eg.png" alt="Egypt" class="selection-flag">
                <span>Egypt</span>
                <span class="selection-year">2026</span>
              </div>
    `
        ;

      lwGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching long weekends:", error);
  }
}
// **************((((((((end fetchLongWeekends))))))))**************
  

// **************((((((((start fetchWeather))))))))**************
async function fetchWeather(lat, lon, cityName) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`);
    const data = await res.json();

    const current = data.current_weather;

    weatherLayout.innerHTML = `
      <div class="weather-hero-card weather-sunny">
              <div class="weather-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>${cityName}</span>
                <span class="weather-time">${new Date().toLocaleDateString()}</span>
              </div>
              <div class="weather-hero-main">
                <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value">${current.temperature}</span>
                    <span class="temp-unit">°C</span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition">Clear sky</div>
                  <div class="weather-feels">Feels like ${current.apparent_temperature}°C</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${data.daily.temperature_2m_max[0]}°</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${data.daily.temperature_2m_min[0]}°</span>
                  </div>
                </div>
              </div>
            </div>
           

          <div class="weather-details-grid">
              <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value-one">45%</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value-two">15 km/h</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value-three">${current.temperature}</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">0%</span>
                </div>
              </div>
            </div>
            

      <div class="weather-section">
        <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
        <div class="hourly-scroll"></div>
      </div>

      <div class="weather-section">
        <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
        <div class="forecast-list"></div>
      </div>
    `
            viewHeaderSelectionThree.innerHTML = `
              <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/eg.png" alt="Egypt" class="selection-flag">
                <span>Egypt</span>
                <span class="selection-city">• Cairo</span>
              </div>
    `
    ;

    const hourlyContainer = document.querySelector('.hourly-scroll');
    if(hourlyContainer) {
      let hourlyHTML = '';
      data.hourly.time.slice(0, 12).forEach((time, i) => {
        hourlyHTML += `
          <div class="hourly-item">
            <span class="hourly-time">${new Date(time).getHours()}:00</span>
            <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
            <span class="hourly-temp">${data.hourly.temperature_2m[i]}°</span>
          </div>
        `;
      });
      hourlyContainer.innerHTML = hourlyHTML;
    }

    const forecastContainer = document.querySelector('.forecast-list');
    if(forecastContainer) {
      let dailyHTML = '';
      data.daily.time.forEach((day, i) => {
        dailyHTML += `
          <div class="forecast-day">
            <div class="forecast-day-name"><span class="day-label">${new Date(day).toLocaleDateString('en-US', { weekday: 'short' })}</span><span class="day-date">${new Date(day).getDate()} ${new Date(day).toLocaleDateString('en-US', { month: 'short' })}</span></div>
            <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
            <div class="forecast-temps"><span class="temp-max">${data.daily.temperature_2m_max[i]}°</span><span class="temp-min">${data.daily.temperature_2m_min[i]}°</span></div>
          </div>
        `;
      });
      forecastContainer.innerHTML = dailyHTML;
    }

  } catch(err) {
    console.error("Error fetching weather:", err);
  }
}
// **************((((((((end fetchWeather))))))))**************

// **************((((((((start fetchSunTimes))))))))**************
async function fetchSunTimes(lat, lng, date, cityName) {
  try {
    const res = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${date}&formatted=0`);
    const data = await res.json();

    if (data.status !== "OK") {
      console.error("Error fetching sun times:", data.status);
      return;
    }

    const sun = data.results;

    function formatTimeUTC(timeStr) {
      const dateObj = new Date(timeStr);
      return dateObj.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', hour12: true});
    }

    const dayLength = sun.day_length; 
    const hours = Math.floor(dayLength / 3600);
    const minutes = Math.floor((dayLength % 3600) / 60);
    const dayPercent = (hours * 60 + minutes) / (24 * 60) * 100;

    const container = document.getElementById("sun-times-content");
    container.innerHTML = `
      <div class="sun-main-card">
        <div class="sun-main-header">
          <div class="sun-location">
            <h2><i class="fa-solid fa-location-dot"></i> ${cityName}</h2>
            <p>Sun times for your selected location</p>
          </div>
          <div class="sun-date-display">
            <div class="date">${new Date(date).toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'})}</div>
            <div class="day">${new Date(date).toLocaleDateString('en-US', { weekday: 'long' })}</div>
          </div>
        </div>
        <div class="sun-times-grid">
          <div class="sun-time-card dawn">
            <div class="icon"><i class="fa-solid fa-moon"></i></div>
            <div class="label">Dawn</div>
            <div class="time">${formatTimeUTC(sun.civil_twilight_begin)}</div>
            <div class="sub-label">Civil Twilight</div>
          </div>
          <div class="sun-time-card sunrise">
            <div class="icon"><i class="fa-solid fa-sun"></i></div>
            <div class="label">Sunrise</div>
            <div class="time">${formatTimeUTC(sun.sunrise)}</div>
            <div class="sub-label">Golden Hour Start</div>
          </div>
          <div class="sun-time-card noon">
            <div class="icon"><i class="fa-solid fa-sun"></i></div>
            <div class="label">Solar Noon</div>
            <div class="time">${formatTimeUTC(sun.solar_noon)}</div>
            <div class="sub-label">Sun at Highest</div>
          </div>
          <div class="sun-time-card sunset">
            <div class="icon"><i class="fa-solid fa-sun"></i></div>
            <div class="label">Sunset</div>
            <div class="time">${formatTimeUTC(sun.sunset)}</div>
            <div class="sub-label">Golden Hour End</div>
          </div>
          <div class="sun-time-card dusk">
            <div class="icon"><i class="fa-solid fa-moon"></i></div>
            <div class="label">Dusk</div>
            <div class="time">${formatTimeUTC(sun.civil_twilight_end)}</div>
            <div class="sub-label">Civil Twilight</div>
          </div>
          <div class="sun-time-card daylight">
            <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
            <div class="label">Day Length</div>
            <div class="time">${hours}h ${minutes}m</div>
            <div class="sub-label">Total Daylight</div>
          </div>
        </div>
      </div>

      <div class="day-length-card">
        <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
        <div class="day-progress">
          <div class="day-progress-bar">
            <div class="day-progress-fill" style="width: ${dayPercent.toFixed(1)}%"></div>
          </div>
        </div>
        <div class="day-length-stats">
          <div class="day-stat">
            <div class="value">${hours}h ${minutes}m</div>
            <div class="label">Daylight</div>
          </div>
          <div class="day-stat">
            <div class="value">${dayPercent.toFixed(1)}%</div>
            <div class="label">of 24 Hours</div>
          </div>
          <div class="day-stat">
            <div class="value">${(100 - dayPercent).toFixed(1)}%</div>
            <div class="label">Darkness</div>
          </div>
        </div>
      </div>
    `
       viewHeaderSelectionFive.innerHTML = `
             <div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/eg.png" alt="Egypt" class="selection-flag">
                <span>Egypt</span>
                <span class="selection-city">• Cairo</span>
              </div> 
    `
    ;
  } catch(err) {
    console.error("Error fetching sun times:", err);
  }
}
// **************((((((((end fetchSunTimes))))))))**************

// **************((((((((start fetchEvents))))))))**************
async function fetchEvents(cityName, countryCode) {
  const container = document.getElementById("events-content");
  container.replaceChildren(); 

  const apiKey = "VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y";
  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&city=${encodeURIComponent(cityName)}&countryCode=${countryCode}&size=20`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data._embedded || !data._embedded.events) {
      container.innerHTML = `<p>No events found for ${cityName}.</p>`;
      return;
    }

    data._embedded.events.forEach(event => {
      const name = event.name;
      const category = event.classifications?.[0]?.segment?.name || "General";
      const imageUrl = event.images?.[0]?.url || "https://via.placeholder.com/400x200";
      const date = event.dates?.start?.localDate || "TBD";
      const time = event.dates?.start?.localTime || "";
      const venue = event._embedded?.venues?.[0]?.name || "Unknown Venue";
      const city = event._embedded?.venues?.[0]?.city?.name || cityName;
      const urlTicket = event.url || "#";

      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-card-image">
          <img src="${imageUrl}" alt="${name}">
          <span class="event-card-category">${category}</span>
          <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
        </div>
        <div class="event-card-body">
          <h3>${name}</h3>
          <div class="event-card-info">
            <div><i class="fa-regular fa-calendar"></i> ${date} ${time}</div>
            <div><i class="fa-solid fa-location-dot"></i> ${venue}, ${city}</div>
          </div>
          <div class="event-card-footer">
            <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
            <a href="${urlTicket}" target="_blank" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
          </div>
        </div>
      `
    
      ;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching events:", err);
    container.innerHTML = `<p>Failed to load events.</p>`;
  }
}
// **************((((((((end fetchEvents))))))))**************

async function fetchExchangeRates() {
  popularCurrencies.innerHTML = `
                  <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/eu.png" alt="EUR" class="flag">
                <div class="info"><div class="code">EUR</div><div class="name">Euro</div></div>
                <div class="rate">0.9200</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/gb.png" alt="GBP" class="flag">
                <div class="info"><div class="code">GBP</div><div class="name">British Pound</div></div>
                <div class="rate">0.7900</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/eg.png" alt="EGP" class="flag">
                <div class="info"><div class="code">EGP</div><div class="name">Egyptian Pound</div></div>
                <div class="rate">30.9000</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/ae.png" alt="AED" class="flag">
                <div class="info"><div class="code">AED</div><div class="name">UAE Dirham</div></div>
                <div class="rate">3.6725</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/sa.png" alt="SAR" class="flag">
                <div class="info"><div class="code">SAR</div><div class="name">Saudi Riyal</div></div>
                <div class="rate">3.7500</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/jp.png" alt="JPY" class="flag">
                <div class="info"><div class="code">JPY</div><div class="name">Japanese Yen</div></div>
                <div class="rate">148.50</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/ca.png" alt="CAD" class="flag">
                <div class="info"><div class="code">CAD</div><div class="name">Canadian Dollar</div></div>
                <div class="rate">1.3500</div>
              </div>
              <div class="popular-currency-card">
                <img src="https://flagcdn.com/w40/in.png" alt="INR" class="flag">
                <div class="info"><div class="code">INR</div><div class="name">Indian Rupee</div></div>
                <div class="rate">83.10</div>
              </div>
  `;
}


// **************((((((((onclick))))))))**************
exploreBtn.addEventListener("click", async () => {
  clearContent();
fetchExchangeRates();
  const countryCode = globalCountry.value || "EG";
  const countryName = globalCountry.options[globalCountry.selectedIndex]?.text || "Egypt";
  const cityName = globalCity.value || "Cairo";
  const year = globalYear.value || new Date().getFullYear();

  renderNewContent(countryCode, countryName, cityName);

  fetchHolidays(countryCode, year);
  fetchLongWeekends(countryCode, year);
  fetchEvents(cityName, countryCode);
  fetchCountryInfo(countryCode);
  try {
 
    const resCountry = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    const countryData = await resCountry.json();

    if (!countryData[0].latlng) {
      console.error("No coordinates found for this country!");
      return;
    }

    const lat = countryData[0].latlng[0];
    const lon = countryData[0].latlng[1];

    
    fetchWeather(lat, lon, cityName);

    const date = `${year}-01-25`;
    fetchSunTimes(lat, lon, date, cityName);

  } catch (err) {
    console.error("Error fetching country info:", err);
  }
});



// **************((((((((delte))))))))**************
function clearAllViews() {
  sectionsToClear.forEach(section => section?.replaceChildren());

  const viewHeaders = [
    viewHeaderSelection,
    viewHeaderSelectionTwo,
    viewHeaderSelectionThree,
    viewHeaderSelectionFour,
    viewHeaderSelectionFive
  ];

  viewHeaders.forEach(header => {
    if(header) header.innerHTML = "";
  });

  selectedDestination.replaceChildren();

  clearFilters();

  views.forEach(v => v.classList.remove("active"));
  const dashboardView = document.getElementById("dashboard-view");
  if(dashboardView) dashboardView.classList.add("active");

  navItems.forEach(item => item.classList.remove("active"));
  if(navItems[0]) navItems[0].classList.add("active");
}

document.addEventListener("click", (e) => {
  if(e.target.closest("#clear-selection-btn")) {
    clearAllViews();
  }
});

function clearFilters() {
  globalCountry.selectedIndex = 0;
  globalCity.innerHTML = `<option value="">Select City</option>`;
  globalYear.selectedIndex = 0;
}

