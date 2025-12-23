import { BiSolidError } from "react-icons/bi";

const Error = () => {
  return (
    <div className="bg-white rounded-3xl p-8 border-l-8 border-red-500">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0 bg-red-100 rounded-full p-4">
          <BiSolidError className="text-red-500 text-3xl"/>
        </div>
        <div>
          <h3 className="text-red-700 font-bold text-2xl mb-2">
            Oops! Something went wrong
          </h3>
          <p className="text-slate-600 text-lg">
            Unable to fetch quotes. Please check your connection and try again.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Error;
