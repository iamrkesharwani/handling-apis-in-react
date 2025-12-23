import { useState } from 'react';
import Controls from './components/Controls';
import Header from './components/Header';
import Hero from './components/Hero';
import axios from 'axios';

const App = () => {
  const [book, setBook] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [subject, setSubject] = useState('fiction');
  const [empty, setEmpty] = useState(true);

  async function getBook() {
    setEmpty(false);
    setLoading(true);
    setError(false);
    setBook(null);

    try {
      const response = await axios.get(
        `https://openlibrary.org/search.json?q=${subject}&fields=key,title,author_name,cover_i&limit=20`
      );
      const docs = response.data.docs;

      if (docs.length === 0) {
        setEmpty(true);
        return;
      }

      const randomDoc = docs[Math.floor(Math.random() * docs.length)];
      setBook(randomDoc);
    } catch (err) {
      setError(true);
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  function addToFavorite() {
    if (!book) return;

    const formatted = {
      id: book.key,
      title: book.title,
      author: book.author_name?.[0] || 'Unknown Author',
      coverId: book.cover_i || null,
    };

    setFavorites((prev) => {
      const exist = prev.find((item) => item.id === formatted.id);
      if (exist) return prev;
      const next = [...prev, formatted];
      return next.length > 4 ? next.slice(1) : next;
    });
  }

  return (
    <div className="h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 text-gray-800 flex flex-col overflow-hidden">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-3 gap-6 px-6 pb-6 overflow-hidden">
        <Hero
          book={book}
          error={error}
          loading={loading}
          empty={empty}
          addToFavorite={addToFavorite}
          getBook={getBook}
        />
        <Controls favorites={favorites} setSubject={setSubject} />
      </main>
    </div>
  );
};

export default App;
