const Loading = () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="flex flex-wrap flex-1 justify-center items-center gap-6 p-10">
      {arr.map((i) => (
        <div
          key={i}
          className="bg-white w-72 h-32 rounded-2xl shadow-lg border border-gray-100 animate-pulse"
        >
          <div className="flex flex-col justify-between items-center h-full p-4">
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
              <div className="ml-4 flex-1 space-y-2">
                <div className="h-5 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="text-right space-y-2">
                <div className="h-5 bg-gray-200 rounded w-20"></div>
                <div className="h-6 bg-gray-200 rounded w-16 ml-auto"></div>
              </div>
            </div>
            <div className="h-5 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loading;
