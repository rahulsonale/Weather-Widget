import TextField from "@mui/material/TextField";
import { useState } from "react";

export default function Searchbox({ updateinfo }) {
  const API_URl = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "0346cf10bd259ee48323a7905fb2816b";
  const [city, setCity] = useState("");
  const [cityname, setCityname] = useState("Search your city");

  let getweatherinfo = async () => {
    try {
      let response = await fetch(
        `${API_URl}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let jsonResponse = await response.json();

      //console.log(jsonResponse);
      let result = {
        humidity: jsonResponse.main.humidity,
        pressure: jsonResponse.main.pressure,
        temp: jsonResponse.main.temp,
        temp_max: jsonResponse.main.temp_max,
        temp_min: jsonResponse.main.temp_min,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (error) {
      console.log(error);
    }
  };

  const handlesearch = async (event) => {
    event.preventDefault();
    console.log(city);
    setCity("");
    let newInfo = await getweatherinfo();
    updateinfo(newInfo);
    setCityname(city);
  };

  const handletextinput = (event) => {
    setCity(event.target.value);
  };

  return (
    <div>
      <h2
        className="text-3xl sm:text-4xl md:text-5xl 
        mt-5 text-white font-serif 
        flex items-center justify-center 
        text-center"
      >
        {cityname}
      </h2>

      <form
        onSubmit={handlesearch}
        className="mt-6 flex flex-col sm:flex-row gap-4 justify-center px-4"
      >
        <TextField
          required
          fullWidth
          value={city}
          onChange={handletextinput}
          className="w-full max-w-lg bg-purple-400 rounded-2xl"
          label="City"
          variant="outlined"
          sx={{
            input: { color: "white", fontWeight: 600 },
            label: { color: "white" },
          }}
        />

        <button
          type="submit"
          className="
            w-full sm:w-auto
            px-4 sm:px-6
            h-[50px]
            text-sm sm:text-base md:text-lg
            text-white
            border-2 border-[#5dc4d8]
            font-serif
            rounded-xl
            bg-blue-400 hover:bg-blue-500
            transition-all duration-300
          "
        >
          Search
        </button>
      </form>
    </div>
  );
}
