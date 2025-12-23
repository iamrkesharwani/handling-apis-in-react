import Icon from './Icon';
import { Compass, Cloud } from 'lucide-react';

const Title = ({ weather }) => {
  function firstLetCap(enter) {
    if (!enter) return '';
    return enter[0].toUpperCase() + enter.slice(1);
  }

  function formatLastUpdate(unix) {
    return new Date(unix * 1000).toLocaleString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatTimezone(seconds) {
    const sign = seconds >= 0 ? '+' : '-';
    const absSecond = Math.abs(seconds);

    const hours = Math.floor(absSecond / 3600);
    const minutes = Math.floor(absSecond % 3600) / 60;

    return `UTC ${sign}${String(hours).padStart(2, '0')}:${String(
      minutes
    ).padStart(2, '0')}`;
  }

  return (
    <section className="backdrop-blur-xl bg-gradient-to-br from-blue-900/40 via-cyan-900/30 to-teal-900/40 border border-white/10 rounded-3xl p-8 shadow-2xl">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        {/* Location Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-5xl font-bold text-cyan-400">
              {firstLetCap(weather?.name)}
            </h1>
            <span className="text-sm bg-cyan-500/20 border border-cyan-500/30 px-3 py-1 rounded-lg font-medium text-cyan-300">
              {weather?.sys?.country}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>
                {weather.coord.lat}° N, {weather.coord.lon}° E
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-cyan-400" />
              <span>{formatTimezone(weather.timezone)}</span>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            Last Updated: {formatLastUpdate(weather.dt)}
          </div>
        </div>

        {/* Temperature Display */}
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-7xl font-bold bg-gradient-to-br from-cyan-200 via-blue-200 to-teal-200 bg-clip-text text-transparent">
              {weather.main.temp.toFixed(0)}°C
            </div>
            <div className="text-slate-300 mt-2 text-lg">
              Feels like {weather.main.feels_like}°C
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
            <Icon weather={weather} />
            <div className="text-center">
              <h3 className="text-xl font-semibold text-cyan-300">
                {firstLetCap(weather?.weather[0].description)}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Title;
