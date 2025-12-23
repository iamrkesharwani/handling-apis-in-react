const Header = ({ city, setCity, getWeather }) => {
  return (
    <header className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search for any city..."
          className="flex-1 rounded-xl bg-slate-900/50 border border-slate-700/50 px-5 py-3 text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
          onClick={() => getWeather(city)}
        >
          Search
        </button>
      </div>
    </header>
  );
};

export default Header;
