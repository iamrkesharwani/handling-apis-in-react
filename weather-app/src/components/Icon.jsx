const Icon = ({ weather }) => {
  function getIconBg(weather) {
    if (!weather) return 'from-slate-500 to-slate-700';

    const main = weather.weather[0].main;
    const clouds = weather.clouds.all ?? 0;

    if (main === 'Clear') return 'from-amber-400 to-orange-500';

    if (main === 'Clouds') {
      if (clouds < 30) return 'from-sky-400 to-blue-500';
      if (clouds > 30) return 'from-slate-400 to-slate-600';
      return 'from-slate-600 to-slate-800';
    }

    if (main === 'Rain') return 'from-blue-500 to-indigo-600';
    if (main === 'Drizzle') return 'from-cyan-500 to-blue-600';
    if (main === 'Thunderstorm') return 'from-purple-600 to-indigo-800';
    if (main === 'Snow') return 'from-cyan-200 to-blue-300';
    if (['Mist', 'Fog', 'Haze'].includes(main))
      return 'from-gray-400 to-slate-600';

    return 'from-slate-500 to-slate-700';
  }
  
  return (
    <>
      <div
        className={`w-20 h-20 bg-gradient-to-br rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${getIconBg(
          weather
        )}`}
      >
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
      </div>
    </>
  );
};

export default Icon;
