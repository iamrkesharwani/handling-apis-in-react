import { Cloud, Wind, Eye, Compass } from 'lucide-react';

const WindAtm = ({ weather }) => {
  function cloudLabel(percent) {
    if (percent < 18) return 'Clear';
    if (percent <= 30) return 'Few Clouds';
    if (percent <= 60) return 'Scattered Clouds';
    if (percent <= 85) return 'Broken Clouds';
    return 'Overcast';
  }

  return (
    <section className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent flex items-center gap-2">
        <Wind className="w-6 h-6 text-cyan-400" />
        Wind & Atmosphere
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          {
            label: 'Wind Speed',
            value: `${weather.wind.speed} m/s`,
            icon: Wind,
            gradient: 'from-cyan-500 to-blue-500',
          },
          {
            label: 'Wind Direction',
            value: `${weather.wind.deg}°`,
            icon: Compass,
            gradient: 'from-blue-500 to-indigo-500',
          },
          {
            label: 'Wind Gust',
            value: `${weather.wind.gust} m/s`,
            icon: Wind,
            gradient: 'from-teal-500 to-cyan-500',
          },
          {
            label: 'Cloudiness',
            value: `${cloudLabel(weather.clouds.all)} (${weather.clouds.all}%)`,
            icon: Cloud,
            gradient: 'from-slate-500 to-slate-600',
          },
          {
            label: 'Visibility',
            value: `${weather.visibility.toLocaleString()} m`,
            icon: Eye,
            gradient: 'from-emerald-500 to-teal-500',
          },
        ].map(({ label, value, icon, gradient }) => {
          const Icon = icon;
          return (
            <div
              key={label}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-5 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              ></div>
              <div className="relative flex items-start justify-between">
                <div className="flex-1">
                  <span className="text-sm text-slate-400 block mb-1">
                    {label}
                  </span>
                  <strong className="text-2xl font-bold text-slate-100">
                    {value}
                  </strong>
                </div>
                <Icon
                  className={`w-8 h-8 bg-gradient-to-br ${gradient} rounded-lg p-1.5 text-white`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WindAtm;
