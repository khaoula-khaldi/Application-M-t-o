async function getWeather() {
  let city = document.getElementById("city").value;


  if (!city) {
    alert("écrire le nom de la ville !");
    return;
  }

  let apiKey = "3603d7140e237fac77969564deb1c7c0";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    console.log("API RESPONSE:", data);

    if (data.cod != 200) {
      document.getElementById("weather-result").innerHTML =
        `<p> ${data.message}</p>`;
      return;
    }

    document.getElementById("weather-result").innerHTML = `
      <h2>${data.name}</h2>
      <p> Temp: ${data.main.temp}°C</p>
      <p> Humidity: ${data.main.humidity}%</p>
      <p> Wind: ${data.wind.speed} m/s</p>
      <p> ${data.weather[0].description}</p>
    `;
  } catch (error) {
    console.log("ERROR:", error);
    document.getElementById("weather-result").innerHTML =
      "<p> Error fetching data</p>";
  }
}