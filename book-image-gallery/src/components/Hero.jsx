import { FaHeart, FaArrowRight } from 'react-icons/fa';
import Skeleton from './Skeleton';
import Error from './Error';
import Empty from './Empty';

const Hero = ({ loading, book, getBook, error, empty, addToFavorite }) => {
  return (
    <section className="col-span-2 flex flex-col gap-5 h-full overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {book && !loading && !error && !empty && (
          <div className="relative rounded-3xl overflow-hidden h-full shadow-2xl shadow-emerald-200/50 border-2 border-white group">
            <img
              src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
              <h2 className="text-5xl font-black text-white drop-shadow-2xl leading-tight">
                {book.title}
              </h2>
              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl border border-emerald-100">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 animate-pulse"></div>
                <span className="text-sm font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {book.author_name?.[0] || 'Unknown Author'}
                </span>
              </div>
            </div>
          </div>
        )}

        {loading && <Skeleton />}
        {error && !loading && <Error />}
        {empty && !loading && <Empty />}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all rounded-2xl py-4 font-bold text-white shadow-lg shadow-emerald-200/50 active:scale-95 hover:shadow-xl"
          onClick={getBook}
        >
          <p>Get New Book</p>
          <FaArrowRight />
        </button>

        <button
          onClick={addToFavorite}
          className="flex-1 flex items-center gap-3 justify-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-all rounded-2xl py-4 font-bold text-white shadow-lg shadow-rose-200/50 active:scale-95 hover:shadow-xl"
        >
          <FaHeart /> Add to Favorites
        </button>
      </div>
    </section>
  );
};

export default Hero;
