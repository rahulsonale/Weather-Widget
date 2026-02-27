export default function Infobox({ info }) {
  const boxes = [
    { label: "Temperature", value: `${info.temp}°C` },
    { label: "Humidity", value: `${info.humidity}%` },
    { label: "Pressure", value: `${info.pressure} hPa` },
    { label: "Weather", value: `${info.weather}` },
    { label: "Min Temp", value: `${info.temp_min}°C` },
    { label: "Max Temp", value: `${info.temp_max}°C` },
  ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10 ">
        {boxes.map((box, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md p-4 sm:p-6 md:p-8 rounded-xl 
  text-white text-center shadow-lg hover:scale-105 transition duration-300 h-[120px] sm:h-[150px] md:h-[180px]"
          >
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl mt-2 font-serif">
              {box.label}
            </h3>
            <h2></h2>
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif mt-2">
              {box.value}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
