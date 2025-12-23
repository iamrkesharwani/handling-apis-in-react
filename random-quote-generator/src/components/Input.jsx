import { FaHashtag } from 'react-icons/fa6';
import { IoArrowRedoSharp } from 'react-icons/io5';

const Input = ({ count, setCount, getQuote }) => {
  return (
    <div className="bg-slate-200 px-10 py-7 rounded-2xl">
      <div className="flex items-center justify-between">
        <p className="flex items-center">
          <FaHashtag className="mr-2 text-lg text-cyan-500" />
          <p className="text-slate-700 font-semibold text-lg mr-3">
            Number of quotes:
          </p>
          <input
            type="number"
            className="px-3 py-1 w-16 border-2 border-slate-300 rounded-xl text-lg font-semibold text-slate-800 focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </p>
        <button
          className="flex items-center gap-2 text-white bg-blue-700 px-4 py-2 rounded-lg active:scale-95 transition"
          onClick={getQuote}
        >
          Generate Count
          <IoArrowRedoSharp />
        </button>
      </div>
    </div>
  );
};

export default Input;
