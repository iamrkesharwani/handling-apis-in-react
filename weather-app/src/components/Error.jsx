const Error = ({ error }) => {
  return (
    <section className="backdrop-blur-xl bg-gradient-to-br from-red-900/40 to-rose-900/40 border-2 border-red-500/50 rounded-2xl p-6 text-center shadow-xl shadow-red-900/20">
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center border-2 border-red-500/50">
          <span className="text-3xl">⚠️</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-red-300 mb-1">
            City Not Found
          </h3>
          <p className="text-red-200/80">{error}</p>
        </div>
      </div>
    </section>
  );
};

export default Error;
