import { FaBook } from 'react-icons/fa6';

const Skeleton = () => {
  return (
    <div className="h-[400px] w-full flex justify-center items-center bg-gradient-to-br from-emerald-100 to-teal-100 rounded-3xl border-2 border-emerald-200 shadow-inner">
      <FaBook
        className="animate-pulse text-emerald-400 duration-500"
        size={120}
      />
    </div>
  );
};

export default Skeleton;