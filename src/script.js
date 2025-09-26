var apiKey = 'cbda813a845233155fae5a1cccab34f3';

function getWeather() {
    var city = document.getElementById('cityInput').value.trim();
    if (city == '') {
        alert('Please enter a city name');
        return;
    }
    
    document.getElementById('searchBtn').innerHTML = 'Loading...';
    document.getElementById('searchBtn').disabled = true;
    
    var url = 'https://api.openweathermap.org/data/2.5/weather?q=' + city + '&appid=' + apiKey + '&units=metric';
    
    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            console.log(data);
            if (data.name) {
                displayWeather(data);
                // save to browser storage
                localStorage.setItem('weather', JSON.stringify(data));
                // clear search box for next search
                document.getElementById('cityInput').value = '';
            } else if (data.cod == '404') {
                alert('City not found. Please check the spelling.');
            } else {
                alert('Something went wrong. Please try again.');
            }
            document.getElementById('searchBtn').innerHTML = 'Get Weather';
            document.getElementById('searchBtn').disabled = false;
        })
        .catch(function(error) {
            console.log(error);
            alert('Unable to get weather data. Check your internet connection.');
            document.getElementById('searchBtn').innerHTML = 'Get Weather';
            document.getElementById('searchBtn').disabled = false;
        });
}

function displayWeather(data) {
    document.getElementById('cityName').innerHTML = data.name;
    document.getElementById('temperature').innerHTML = data.main.temp + '°C';
    document.getElementById('description').innerHTML = data.weather[0].description;
    document.getElementById('humidity').innerHTML = data.main.humidity + '%';
    var icon = data.weather[0].icon;
    document.getElementById('weatherIcon').src = 'https://openweathermap.org/img/wn/' + icon + '.png';
    document.getElementById('weatherDisplay').style.display = 'block';
}

function loadLastWeather() {
    var lastWeather = localStorage.getItem('weather');
    if (lastWeather) {
        var weatherData = JSON.parse(lastWeather);
        displayWeather(weatherData);
    } else {
        alert('No saved weather');
    }
}

// button events
document.getElementById('searchBtn').onclick = function() {
    getWeather();
};

document.getElementById('loadCachedBtn').onclick = function() {
    loadLastWeather();
};

// enter key to search
document.getElementById('cityInput').onkeydown = function(e) {
    if (e.key == 'Enter') {
        getWeather();
    }
}
