const API_KEY="4b7c696bc421413c9e493042252509";
const BASE_URL="//api.weatherapi.com/v1";
// src/response.js
export const fetchWeatherData = async (cityName) => {
  try {
    const response = await fetch(
      `${BASE_URL}/current.json?key=${API_KEY}&q=${cityName}&aqi=no`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};
