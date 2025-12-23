

const Loading = () => {
  return (
    <section className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
      <div className="relative mb-6 flex justify-center items-center">
        <div className="w-20 h-20 border-slate-700 rounded-full border-4"></div>
        <div className="h-20 w-20 border-4 border-transparent border-t-cyan-500 border-r-blue-500 rounded-full absolute top-0 animate-spin"></div>
      </div>
      <p className="text-slate-300 text-lg">Loading weather data...</p>
    </section>
  );
};

export default Loading;
