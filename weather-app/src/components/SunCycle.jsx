import { Sunrise, Sunset } from 'lucide-react';

const SunCycle = ({ weather }) => {
  function formatTime(unix, timezone) {
    return new Date((unix + timezone) * 1000).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    });
  }

  return (
    <section className="backdrop-blur-xl bg-gradient-to-br from-orange-900/30 via-amber-900/20 to-yellow-900/30 border border-white/10 rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent flex items-center gap-2">
        <Sunrise className="w-6 h-6 text-amber-400" />
        Sun Cycle
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            label: 'Sunrise',
            value: `${formatTime(weather.sys.sunrise, weather.timezone)}`,
            icon: Sunrise,
            gradient: 'from-orange-400 to-amber-500',
          },
          {
            label: 'Sunset',
            value: `${formatTime(weather.sys.sunset, weather.timezone)}`,
            icon: Sunset,
            gradient: 'from-rose-500 to-orange-600',
          },
        ].map(({ label, value, icon, gradient }) => {
          const Icon = icon;
          return (
            <div
              key={label}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <span className="text-sm text-slate-400 block mb-2">
                    {label}
                  </span>
                  <strong className="text-3xl font-bold text-slate-100">
                    {value}
                  </strong>
                </div>
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SunCycle;
