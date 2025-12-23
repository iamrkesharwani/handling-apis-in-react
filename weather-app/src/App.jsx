import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
import Header from './components/Header';
import Title from './components/Title';
import Temperature from './components/Temperature';
import WindAtm from './components/WindAtm';
import SunCycle from './components/SunCycle';
import Loading from './components/Loading';
import Error from './components/Error';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getWeather(ct) {
    setLoading(true);
    setWeather(null);
    setError(null);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${ct}&units=metric&appid=ca99bdd3e4e03c83dd039eb7cecbb03a `
      );
      setWeather(response.data);
    } catch (err) {
      console.log(err);
      setError('Error finding data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getWeather('Kharagpur');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100 px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <Header city={city} setCity={setCity} getWeather={getWeather} />

        <main className="space-y-6">
          {weather && (
            <>
              <Title weather={weather} />

              <Temperature weather={weather} />

              <WindAtm weather={weather} />

              <SunCycle weather={weather} />
            </>
          )}

          {loading && <Loading />}

          {error && <Error error={error} />}
        </main>
      </div>
    </div>
  );
};

export default App;
