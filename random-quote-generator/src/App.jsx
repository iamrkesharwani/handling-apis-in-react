import { useState } from 'react';
import Header from './components/Header';
import Input from './components/Input';
import Quote from './components/Quote';
import Error from './components/Error';
import Loader from './components/Loader';
import axios from 'axios';
import Empty from './components/Empty';

const App = () => {
  const [quoteCount, setQuoteCount] = useState(1);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [empty, setEmpty] = useState(true);

  async function getQuote() {
    setEmpty(false);
    setLoading(true);
    setQuote(null);
    setError(false);
    try {
      const response = await axios.get(
        `https://motivational-spark-api.vercel.app/api/quotes/random/${quoteCount}`
      );
      setQuote(response.data);
    } catch (err) {
      setError(true);
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full min-h-screen bg-slate-900 p-5">
      <Header />
      <div className="px-44 pt-10 space-y-5">
        <Input
          count={quoteCount}
          setCount={setQuoteCount}
          getQuote={getQuote}
        />
        {empty && <Empty />}
        {quote && quote.map((q, i) => <Quote key={i} quote={q} />)}
        {error && <Error />}
        {loading && <Loader />}
      </div>
    </div>
  );
};

export default App;
