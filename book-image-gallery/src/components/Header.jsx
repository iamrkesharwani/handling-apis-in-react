import { FaBookReader } from "react-icons/fa";

const Header = () => {
  return (
    <header className="max-w-7xl w-full mx-auto pt-8 pb-6 px-6">
      <h1 className="text-4xl font-black flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        <FaBookReader className="text-emerald-600" /> Book Explorer
      </h1>
      <p className="text-gray-500 mt-2 text-base font-medium ml-1">
        Random Books. Real Authors. Authenticity Guaranteed.
      </p>
    </header>
  );
};

export default Header;
