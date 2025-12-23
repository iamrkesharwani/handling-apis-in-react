import { FaBookOpen } from 'react-icons/fa';

const Controls = ({ favorites, setSubject }) => {
  const FALLBACK_URL =
    'https://placehold.co/400x600/0f172a/94a3b8?text=No+Cover';

  return (
    <aside className="space-y-4 flex flex-col h-full overflow-hidden">
      <div className="bg-white/80 backdrop-blur-sm shadow-lg shadow-emerald-100/50 rounded-3xl p-6 border border-emerald-100">
        <h2 className="font-bold text-lg mb-4 text-emerald-900">
          Filter by Subject
        </h2>
        <select
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-white border-2 border-emerald-200 rounded-2xl px-5 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all cursor-pointer hover:border-emerald-300"
        >
          <option value={'fiction'}>Fiction</option>
          <option value={'javascript'}>Javascript</option>
          <option value={'history'}>History</option>
          <option value={'science'}>Science</option>
          <option value={'biography'}>Biography</option>
        </select>
      </div>

      <div className="bg-white/80 backdrop-blur-sm shadow-lg shadow-emerald-100/50 rounded-3xl p-6 border border-emerald-100 flex-1 flex flex-col overflow-hidden">
        <h2 className="font-bold text-lg mb-4 text-emerald-900">Favorites</h2>
        <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-2">
          {favorites.map((fav) => (
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-200 shadow-md hover:shadow-lg transition-shadow">
              <img
                src={
                  fav.coverId
                    ? `https://covers.openlibrary.org/b/id/${fav.coverId}-M.jpg`
                    : FALLBACK_URL
                }
                alt="Favorite book"
                className="w-full h-28 object-cover"
              />
              <span className="absolute bottom-2 left-2 text-xs bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full font-semibold text-emerald-700 shadow-sm">
                {fav.author}
              </span>
            </div>
          ))}

          {!favorites.length && (
            <div className="col-span-2 text-emerald-400 text-sm py-12 border-2 border-dashed border-emerald-200 rounded-2xl flex flex-col items-center justify-center gap-3 bg-emerald-50/50">
              <FaBookOpen size={32} className="opacity-50" />
              <p className="font-medium">No favorites yet</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Controls;
