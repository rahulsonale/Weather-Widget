import "./App.css";

import Weatherapp from "./Weatherapp";

function App() {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-[#5dc4d8] font-bold text-center">
        Welcome to Weather Widget
      </h1>
      <Weatherapp />
    </>
  );
}

export default App;
