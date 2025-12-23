const Loader = () => {
  return (
    <div className="bg-white rounded-3xl p-16 mb-8 shadow-2xl">
      <div className="flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-cyan-500 rounded-full animate-spin mb-6"></div>
        <p className="text-slate-600 font-semibold text-xl">
          Fetching quotes...
        </p>
      </div>
    </div>
  );
};

export default Loader;
