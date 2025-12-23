import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Loading from './components/Loading';
import Cards from './components/Cards';

const API_LINK =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [crypto, setCrypto] = useState([]);
  const [lastUpdated, setLastUpdated] = useState('')

  async function getCrypto() {
    try {
      setLoading(true);
      const response = await axios.get(API_LINK);
      setCrypto(response.data);
      setLastUpdated(newDate())
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  function newDate() {
    const date = new Date();

    const time = date
      .toLocaleString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
      .replace(/\b(am|pm)\b/i, (match) => match.toUpperCase());

    return time;
  }

  useEffect(() => {
    getCrypto();

    const interval = setInterval(() => {
      getCrypto();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col font-body min-h-screen pt-6">
      <Header date={lastUpdated} />
      {loading && <Loading />}
      {!loading && crypto.length > 0 && <Cards crypto={crypto} />}
    </div>
  );
};

export default App;
