import {
  Gauge,
  Droplets,
  ThermometerSun,
  ThermometerSnowflake,
  Mountain,
  Waves,
} from 'lucide-react';

const Temperature = ({weather}) => {
  return (
    <section className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent flex items-center gap-2">
        <ThermometerSun className="w-6 h-6 text-cyan-400" />
        Temperature Details
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          {
            label: 'Min Temp',
            value: `${weather.main.temp_min}°C`,
            icon: ThermometerSnowflake,
            gradient: 'from-blue-500 to-cyan-500',
          },
          {
            label: 'Max Temp',
            value: `${weather.main.temp_max}°C`,
            icon: ThermometerSun,
            gradient: 'from-orange-500 to-red-500',
          },
          {
            label: 'Pressure',
            value: `${weather.main.pressure} hPa`,
            icon: Gauge,
            gradient: 'from-teal-500 to-emerald-500',
          },
          {
            label: 'Humidity',
            value: `${weather.main.humidity}%`,
            icon: Droplets,
            gradient: 'from-blue-400 to-cyan-400',
          },
          {
            label: 'Sea Level',
            value: `${weather.main.sea_level} hPa`,
            icon: Waves,
            gradient: 'from-blue-500 to-teal-500',
          },
          {
            label: 'Ground Level',
            value: `${weather.main.grnd_level} hPa`,
            icon: Mountain,
            gradient: 'from-slate-500 to-slate-600',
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

export default Temperature;
