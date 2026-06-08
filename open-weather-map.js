const API_KEY = "";

async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching weather for ${city}:`, error.message);
    throw error;
  }
}

const AbucayWeather = await getWeather("Abucay, PH")
const TaguigWeather = await getWeather("Taguig, PH")

const weatherData = {
  Abucay: AbucayWeather,
  Taguig: TaguigWeather
}

console.log(weatherData)

// module.exports = { getWeather };