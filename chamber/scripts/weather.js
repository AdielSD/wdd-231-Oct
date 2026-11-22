const currentWeather = document.querySelector("#current-weather");
const weatherForecast = document.querySelector("#weather-forecast");

const latitude = -12.0464;
const longitude = -77.0428;
const apiKey = "f1bc926cadcb58bf1a382fa41fad77e4";

const weatherURL =
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;


//const iconCode = data.weather[0].icon;
//const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;



async function getWeather() {
    try {
        const response = await fetch(weatherURL);


         if (!response.ok) {
            throw new Error("Could not retrieve weather data");
        }  


        const data = await response.json();
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const city = data.name;
        const windSpeed = (data.wind.speed * 3.6).toFixed(1);
        const iconCode = data.weather[0].icon;
        const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
        
        currentWeather.innerHTML = `
        <h2>Current Weather</h2>
        <p>${city}</p>
        <img src="${iconURL}" alt="${description}" width="100" height="100">
        <p>${temperature.toFixed(1)} °C</p>
        <p>Wind: ${windSpeed} km/h</p>
        <p>${description}</p>`;


        console.log(data);

    } catch (error) {
        console.error("Error getting weather:", error);
    }

    
}

getWeather();
//currentWeather.textContent = "Loading weather...";
//weatherForecast.textContent = "Loading forecast...";

//get forecast


async function getForecast() {
    try {
        const response = await fetch(forecastURL);

        if (!response.ok) {
            throw new Error("Could not retrieve forecast data");
        }

        const data = await response.json();

        const middayForecasts = data.list.filter(forecast => {
            return forecast.dt_txt.includes("12:00:00");
        });

        const threeDayForecast = middayForecasts.slice(0, 3);

        console.log(threeDayForecast);
        console.log(data);
        console.log(middayForecasts);

        weatherForecast.innerHTML = threeDayForecast.map(forecast => {
            const date = new Date(forecast.dt_txt);
            const temperature = forecast.main.temp;
            const description = forecast.weather[0].description;
            const icon = forecast.weather[0].icon;

            return `
            <article class="forecast-card">
                <h3>${date.toLocaleDateString("en-US", { weekday: "long" })}</h3>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" width="64" height="64">
                <p>${temperature.toFixed(1)} °C</p>
                <p>${description}</p>
            </article>`;
        }).join("");

    } catch (error) {
        console.error("Error getting forecast:", error);
    }
}

getForecast();
