import { FaBookOpen } from 'react-icons/fa';

const Empty = () => {
  return (
    <div className="h-[400px] w-full flex flex-col justify-center items-center bg-gradient-to-br from-slate-50 to-gray-100 rounded-3xl border-2 border-gray-200 shadow-inner">
      <FaBookOpen className="text-gray-300 mb-4" size={80} />
      <p className="text-gray-600 font-bold text-lg">No Book Selected</p>
      <p className="text-gray-500 text-sm mt-2">
        Click "Get New Book" to start exploring
      </p>
    </div>
  );
};

export default Empty;
