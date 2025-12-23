import { coins } from './Imports';

const Item = ({ coin }) => {
  const firstUperLetter = coin.id.charAt(0).toUpperCase() + coin.id.slice(1);
  const profit = coin.price_change_percentage_24h > 0;

  const formatTime = (dateString) => {
    const date = new Date(dateString);

    const time = date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    return time;
  };

  const formatDay = (dateString) => {
    const date = new Date(dateString);

    const day = date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    return day;
  };

  return (
    <div className="bg-white w-72 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
      <div className="flex items-center p-4">
        <img
          src={coins[coin.id] || coins.default}
          className="h-12 w-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full p-2 object-cover"
        />
        <div className="ml-4 flex-1">
          <h1 className="font-bold text-gray-900">{firstUperLetter}</h1>
          <h2 className="text-gray-500 text-sm font-medium">
            {coin.symbol.toUpperCase()}
          </h2>
        </div>
        <div className="text-right">
          <h1 className="font-bold text-gray-900 text-lg">
            ${coin.current_price.toLocaleString()}
          </h1>
          <div
            className={`text-xs font-semibold px-2 py-1 rounded-md mt-1 ${
              profit ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}
          >
            {profit ? '+' : ''}
            {coin.price_change_percentage_24h.toFixed(2)}%
          </div>
        </div>
      </div>
      <div className="px-4 pb-3 border-t border-gray-100 pt-2">
        <p className="text-gray-500 text-xs space-x-1">
          <span>Last updated:</span>
          <span className="font-medium text-gray-700">
            {formatTime(coin.last_updated)}
          </span>
          <span>({formatDay(coin.last_updated)})</span>
        </p>
      </div>
    </div>
  );
};

export default Item;
