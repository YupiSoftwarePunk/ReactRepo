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

// export const HooksApiMemo = () => {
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

const Child = memo(({ name, surname }) => {
  return (
    <h3>
      Hello {name} {surname}!
    </h3>
  );
});

const LongText = memo(({ value, onChange }) => {
  // console.log('text render');
  return <textarea value={value} onChange={onChange} />;
});

export const HooksApiMemo = () => {
  const [name, setName] = useState('');
  const [surn, setSurn] = useState('');
  const [text, setText] = useState('');

  const handleOnChange = useCallback((e) => {
    console.log('text render');
    setText(e.target.value);
  }, []);

  const handleNameOnChange = useCallback((e) => {
    console.log('name render');
    setName(e.target.value);
  }, []);

  return (
    <div>
      <label>
        name:
        <input value={name} onChange={handleNameOnChange} />
      </label>
      <br />
      <label>
        Text:
        <LongText value={text} onChange={handleOnChange} />
      </label>
      {/* <label>
        surname:
        <input value={surn} onChange={(e) => setSurn(e.target.value)} />
        <Child name={name} surname={surn} />
      </label> */}
    </div>
  );
};
