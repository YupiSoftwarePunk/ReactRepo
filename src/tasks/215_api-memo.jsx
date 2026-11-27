import { memo, useCallback, useState } from 'react';
const Increment = memo(({ value, hancleIncrement }) => {
  console.warn('increment');
  return (
    <p>
      <button onClick={hancleIncrement}>Increment: {value}</button>
    </p>
  );
});

const Dencrement = memo(({ value1, handleDecrement }) => {
  console.error('decrement');
  return (
    <p>
      <button onClick={handleDecrement}>Decrement: {value1}</button>
    </p>
  );
});

export const HooksApiMemo = () => {
  const [value, setValue] = useState(0);
  const [value1, setValue1] = useState(0);
  const handleIncrement = useCallback(() => {
    setValue((prev) => prev + 1);
  }, []);

  const handleDecrement = useCallback(() => {
    setValue1((prev) => prev - 1);
  }, []);
  return (
    <div>
      <Increment value={value} hancleIncrement={handleIncrement} />
      <Dencrement value1={value1} handleDecrement={handleDecrement} />
    </div>
  );
};
