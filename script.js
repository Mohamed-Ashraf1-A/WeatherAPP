const apiKey = "0cf457c42b74d8dc289dacfe4ca4069e";

async function getWeather() {

    const city =
    document.getElementById("cityInput").value;

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.cod == "404") {

            alert("City not found");

            return;
        }

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("temperature").innerHTML =
        Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerHTML =
        data.weather[0].description;

        document.getElementById("humidity").innerHTML =
        data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
        data.wind.speed + " km/h";

    }

    catch(error) {

        console.log(error);

        alert("Something went wrong");
    }

}