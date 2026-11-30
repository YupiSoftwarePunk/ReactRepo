import { memo, useCallback, useState } from 'react';
// const Increment = memo(({ value, hancleIncrement }) => {
//   console.warn('increment');
//   return (
//     <p>
//       <button onClick={hancleIncrement}>Increment: {value}</button>
//     </p>
//   );
// });

// const Dencrement = memo(({ value1, handleDecrement }) => {
//   console.error('decrement');
//   return (
//     <p>
//       <button onClick={handleDecrement}>Decrement: {value1}</button>
//     </p>
//   );
// });

// export const UseCallBack = () => {
//   const [value, setValue] = useState(0);
//   const [value1, setValue1] = useState(0);
//   const handleIncrement = useCallback(() => {
//     setValue((prev) => prev + 1);
//   }, []);

//   const handleDecrement = useCallback(() => {
//     setValue1((prev) => prev - 1);
//   }, []);
//   return (
//     <div>
//       <Increment value={value} hancleIncrement={handleIncrement} />
//       <Dencrement value1={value1} handleDecrement={handleDecrement} />
//     </div>
//   );
// };

const Items = memo(({ items, addItem }) => {
  const result = items.map((item, index) => {
    return <p key={index}>{item}</p>;
  });

  console.log('Items render');

  return (
    <div>
      <button onClick={addItem}>add item</button>
      <h3>Our items</h3>
      {result}
    </div>
  );
});

const Products = memo(({ prods, addProd }) => {
  console.log('products render');
  return (
    <>
      <button onClick={addProd}>add new prod</button>
      <ul>
        {prods.map((prod, i) => (
          <li key={i}>{prod}</li>
        ))}
      </ul>
    </>
  );
});

export const UseCallBack = () => {
  const [num, setNum] = useState(0);
  const [items, setItems] = useState([]);
  const [par, setPar] = useState('text');
  const [prods, setProds] = useState([]);

  const addItem = useCallback(() => {
    setItems(() => [...items, 'New item']);
  }, [items]);

  const handleClick = () => {
    setPar(par + '!');
  };

  const addProd = useCallback(() => {
    setProds(() => [...prods, 'new prod']);
  }, [prods]);

  return (
    <>
      <div>
        <button onClick={() => setNum(num + 1)}>click</button>
        <p>clicks: {num}</p>
        <br />
      </div>
      <Items items={items} addItem={addItem} />
      <p onClick={handleClick}>{par}</p>
      <Products prods={prods} addProd={addProd} />
    </>
  );
};

export default memo(Items);
