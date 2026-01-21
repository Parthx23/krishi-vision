export const MOCK_USER_CONTEXT = {
  location: "Indore, MP",
  crop: "Soybean",
  problem: "Pest infection",
  intent: "planning pesticide spray today"
};

export const MOCK_WEATHER_DATA = {
  location: "Indore, MP",
  forecast: "Heavy Rain Expected",
  precipitation_prob: 85,
  temp: "28°C",
  humidity: "92%"
};

export const MOCK_MANDI_DATA = {
  market: "Indore Mandi",
  commodity: "Soybean",
  price: 5250,
  trend: "up", // up, down, stable
  last_updated: "Today, 10:30 AM"
};

export const AI_RESPONSE = {
  hindi: "Aaj shaam baarish hone ke chances hain, isliye dawa kal subah spray karein. Indore mandi mein soybean ka rate ₹5,250/quintal chal raha hai — bechna faydemand rahega.",
  english_translation: "Chances of rain this evening, so spray pesticide tomorrow morning. Soybean rate in Indore mandi is ₹5,250/quintal — selling would be profitable."
};

export const STEPS = [
  { id: 1, label: "Analyzing Request", status: "complete" },
  { id: 2, label: "Checking Weather Forecast", function: "getWeather('Indore')", status: "pending" },
  { id: 3, label: "Checking Mandi Prices", function: "getMandiPrice('Soybean', 'Indore')", status: "pending" },
  { id: 4, label: "Synthesizing Advice", status: "pending" }
];
