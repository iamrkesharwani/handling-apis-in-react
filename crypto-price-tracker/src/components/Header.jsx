const Header = ({ date }) => {
  return (
    <div className="px-16 flex justify-between items-center">
      <div className="text-gray-900">
        <h1 className="text-6xl font-heading font-bold text-stone-800">
          Crypto Markets
        </h1>
        <p className="font-normal mt-3 text-gray-600 text-lg">
          Live cryptocurrency price tracker
        </p>
      </div>
      <div className="bg-white flex flex-col gap-2 items-center px-4 py-2 rounded-xl shadow-md border border-gray-100">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="h-2.5 w-2.5 bg-green-500 rounded-full"></div>
            <div className="absolute top-0 left-0 h-2.5 w-2.5 bg-green-500 rounded-full animate-ping"></div>
          </div>
          <p className="font-semibold text-gray-900 text-sm">Live</p>
        </div>
        <div className="text-xs">Last Updated: {date}</div>
      </div>
    </div>
  );
};

export default Header;
