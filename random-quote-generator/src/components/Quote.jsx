import { useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { FaCopy, FaCheck } from 'react-icons/fa6';

const Quote = ({ quote }) => {
  const [copy, setCopy] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`"${quote.quote}" — ${quote.author}`);
      setCopy(true);
      setTimeout(() => setCopy(false), 1500);
    } catch (err) {
      console.error('Copy failed', err);
    }
  }

  return (
    <div>
      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-start gap-6 mb-2">
          <FaQuoteLeft size={45} className="text-cyan-500 ml-3" />
          <p className="text-2xl text-slate-800 leading-relaxed font-serif">
            {quote.quote}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div>
            <p className="text-slate-800 font-bold text-xl ml-[4.35rem]">
              {quote.author}
            </p>
          </div>

          <button
            className="flex items-center gap-2  bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-semibold  hover:shadow-md transition active:scale-95 border-2 border-transparent hover:border-slate-600"
            onClick={handleCopy}
          >
            {copy ? <FaCheck /> : <FaCopy />}
            {copy ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quote;
