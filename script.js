const apiKey = "f95d4e5bca0565268d1031d71708e1b2";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const search_box = document.querySelector('.search-box input')
const search_button = document.querySelector('.search-box button')
const weatherIcon = document.querySelector('.weather-icon')



async function checkWheater(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".Temprature").innerHTML = Math.round(data.main.temp) + "°c"
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%"
    document.querySelector(".Wind_Speed").innerHTML = data.wind.speed + "kp/h"

    if(data.weather[0].main == "Haze"){
        weatherIcon.src = "/img/haze.png"
    }

    else if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "/img/cloudy.png"
    }

    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "/img/sun.png"
    }

    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "/img/rain.png"
    }

    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "/img/rainy-day.png"
    }

    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "/img/fog.png"
    }

}
search_button.addEventListener("click", ()=>{
    checkWheater(search_box.value);
})
