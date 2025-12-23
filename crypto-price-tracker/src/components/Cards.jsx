import Item from './Item';

const Cards = ({ crypto }) => {
  return (
    <div className="flex flex-wrap flex-1 justify-center items-center gap-6 p-10">
      {crypto.map((item) => (
        <Item key={item.id} coin={item} />
      ))}
    </div>
  );
};

export default Cards;
