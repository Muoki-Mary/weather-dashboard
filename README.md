# Weather Dashboard

A simple weather app where you can search for current weather in any city. Built with HTML, CSS, and JavaScript.

## What it does

- Get weather data from OpenWeatherMap
- Should work on different devices
- Saves your last search so it works offline
- Simple and easy to use

## How to run it

1. Open `src/index.html` in your browser
2. Type in a city name
3. Hit the button to get weather info

## How I built it

I used basic web technologies to keep it simple. The app connects to a weather API to get real data, and I added some caching so it still works when you're offline.

## What I learned

- How to use fetch() to get data from APIs
- localStorage to save data in the browser
- Handling errors when the API doesn't work
- Basic CSS styling and layout

## Challenges I faced

- Getting the API key to work took a while
- Had to figure out how to store the weather data
- Making the buttons work properly was tricky at first

## Files

```
src/
├── index.html    # The main page
├── style.css     # How it looks  
└── script.js     # How it works
```
