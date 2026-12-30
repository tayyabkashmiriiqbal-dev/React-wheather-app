import { useState } from "react";
import axios from "axios";
import "./index.css"

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  async function addWeather(event) {
    event.preventDefault();
    if (!city) return;

    try {
      let response = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`,
      );
      console.log("Data aa gya:", response.data);
      setWeather(response.data);
    } catch (error) {
      console.log("City nahi mili", error);
      setWeather(null);
    }
  }

  return (
    <>
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
<h1 className="text-4xl text-amber-700" >Weather App</h1>
      <form onSubmit={addWeather} className="flex gap-2 mb-6"  >
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
           className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <button   type="submit" 
      className="px-5 py-2 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition cursor-pointer">Submit</button>
      </form>

      {weather && (
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm flex flex-col items-center gap-2 text-gray-800">
      {weather.current?.condition?.icon && (
      <img src={weather.current.condition.icon} alt="icon" width="70"  className="mb-2"   />
          )}
          
          <h3 className="bg-amber-400 px-3 py-1 rounded-md font-semibold text-sm">Country :{weather.location?.country}</h3>
          <h3 className="text-2xl font-bold">City: {weather.location?.name}</h3>
          <p className="text-lg font-medium">Temperature: {weather.current?.temp_c}°C</p>
          <p className="text-gray-600">Humidity: {weather.current?.humidity}%</p>
          <p className="text-gray-600">Condition: {weather.current?.condition?.text}</p>
        </div>
        )}
    </div>
      
      
    </>
  );
}

export default App;

