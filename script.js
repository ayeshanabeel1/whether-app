async function getWeather() {
  let city = document.getElementById("cityInput").value;
  let apiKey = "e3b8921ebae2c2992164f5ae977a9b0d"; 
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  let response = await fetch(url);
  let data = await response.json();

  if (data.cod === "404") {
    document.getElementById("weatherResult").innerHTML = "City not found!";
  } else {
    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>🌡 Temperature: ${data.main.temp} °C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
    `;
  }
}