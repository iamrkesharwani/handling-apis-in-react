import { FaExclamationTriangle } from 'react-icons/fa';

const Error = () => {
  return (
    <div className="h-[400px] w-full flex flex-col justify-center items-center bg-gradient-to-br from-red-50 to-rose-100 rounded-3xl border-2 border-red-200 shadow-inner">
      <FaExclamationTriangle className="text-red-400 mb-4" size={80} />
      <p className="text-red-600 font-bold text-lg">
        Oops! Something went wrong
      </p>
      <p className="text-red-500 text-sm mt-2">Try again to load a new book</p>
    </div>
  );
};

export default Error;
