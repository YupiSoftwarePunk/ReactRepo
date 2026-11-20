import { useRef, useState } from 'react';

const Reff = () => {
  let local = 0;
  const ref = useRef(0);
  const [state, setState] = useState(0);

  const handleRef = () => {
    ref.current = ref.current + 1;
    console.log(ref.current);
  };

  const handleState = () => {
    setState(state + 1);
    console.log(state);
  };

  const handleTemp = () => {
    local += 1;
    console.log(local);
  };

  return (
    <div>
      <button onClick={handleState}>state {state} </button>
      <button onClick={handleRef}>ref {ref.current}</button>
      <button onClick={handleTemp}>local {local}</button>
    </div>
  );
};

export { Reff };

// state хранит состояние и вызывает ререндер при обновлении
// ref обновляет значение по ссылке, но не вызывает реерндер, сохраняет состояние после ререндера
// обноявляет значение до ререндера, после знвчение сбрасывается
