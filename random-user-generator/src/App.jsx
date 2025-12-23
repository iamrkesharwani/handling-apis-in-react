import { useState } from 'react';
import axios from 'axios';
import { FaPhone, FaArrowRight } from 'react-icons/fa6';
import { IoLocationSharp } from 'react-icons/io5';
import { useEffect } from 'react';

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchUser() {
    setUser(null);
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get('https://randomuser.me/api/');
      setUser(response.data.results[0]);
    } catch (err) {
      setError('Failed to load user. Please try again.');
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg flex flex-col">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col h-full">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex-shrink-0">
            <h1 className="text-xl font-bold text-white tracking-tight">
              Random User Generator
            </h1>
          </div>

          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            <div className="flex justify-end">
              <button
                className="group relative px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 transform disabled:opacity-50 disabled:cursor-not-allowed
"
                onClick={fetchUser}
                disabled={loading}
              >
                <span className="flex items-center gap-2">
                  Generate New User
                  <FaArrowRight />
                </span>
              </button>
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="relative">
                  <div className="h-14 w-14 border-4 border-slate-200 rounded-full"></div>
                </div>
                <div className="h-14 w-14 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin absolute top-0 left-0"></div>
                <p className="text-slate-600 text-sm font-medium mt-3">
                  Loading user data...
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
                {error}
              </div>
            )}

            {user && (
              <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-200 rounded-2xl p-5 space-y-4 shadow-inner">
                <div className="relative flex items-center gap-4">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg overflow-hidden">
                      <img
                        src={user.picture.medium}
                        alt={`${user.name.first} ${user.name.last}`}
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="text-lg font-bold text-slate-800">
                      {user.name.first} {user.name.last}
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 gap-3 pt-1">
                  <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <IoLocationSharp
                      className="text-blue-600 mt-0.5"
                      size={25}
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Location
                      </p>
                      <p className="text-sm text-slate-800 font-medium mt-0.5">
                        {user.location.city}, {user.location.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                    {<FaPhone className="text-blue-600 mt-0.5" size={19} />}
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Phone
                      </p>
                      <p className="text-sm text-slate-800 font-medium mt-0.5">
                        {user.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
