import { useState } from "react";
import Searchbox from "./Searchbox";
import Infobox from "./Infobox";

export default function Weatherapp() {
  const [weatherinfo, setWeatherinfo] = useState(null);

  const handleinfo = (newinfo) => {
    if (newinfo) {
      setWeatherinfo(newinfo);
    }
  };

  return (
    <>
      <Searchbox updateinfo={handleinfo} />

      {weatherinfo && <Infobox info={weatherinfo} />}
    </>
  );
}
