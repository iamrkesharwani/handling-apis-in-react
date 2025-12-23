import { FaQuoteLeft } from 'react-icons/fa';

const Header = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 pt-10">
      <div className="flex gap-4 items-center">
        <FaQuoteLeft size={45} className="text-cyan-400" />
        <h1 className="text-6xl font-bold text-slate-200">Quote Generator</h1>
      </div>
      <p className="text-slate-400 text-xl">
        Discover inspiration from great minds
      </p>
    </div>
  );
};

export default Header;
