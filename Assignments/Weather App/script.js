const weatherApiKey = "03261c1d398f7ab79cf19f1e265fcc21";
const city = "Tooele,UT,US";
const weatherApiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=imperial`;
const currentTemp = document.getElementById("current-temp");
const locate = document.getElementById("weather_location");
const desc = document.getElementById("current-desc");
const img = document.getElementById("img");

fetch(weatherApiUrl)
  .then((response) => {
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log(data);
    const townName = data.name;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    currentTemp.textContent = temp;
    desc.textContent = description;
    locate.textContent = townName;
    img.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  })
  .catch((error) => {
    console.error(error);
  });
