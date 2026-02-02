import { Card } from '$/common/components/card';
import { useState } from 'react';
import { Button } from './button';

export const Counter = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState(0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCount = Number(formData.get('count'));
    setCount(newCount);
  }
  return (
    <Card className="border-primary-500 flex w-2/3 flex-col items-center gap-8">
      <h1>Days Since the Last Accident</h1>
      <p className="text-6xl">{count}</p>
      <CounterControlls setCount={setCount} />
      <FormControlls
        handleSubmit={handleSubmit}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
    </Card>
  );
};

type CounterControllsProps = {
  // setCount: (count: number | ((previous: number) => void) /** extra works */) => void;
  setCount: React.Dispatch<React.SetStateAction<number>>; // Better way
};

const CounterControlls = ({ setCount }: CounterControllsProps) => {
  return (
    <div className="flex gap-2">
      <button onClick={() => setCount((previous) => previous - 1)}>➖ Decrement</button>
      <button onClick={() => setCount(0)}>🔁 Reset</button>
      <button onClick={() => setCount((previous) => previous + 1)}>➕ Increment</button>
    </div>
  );
};

type FormControllsProps = {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  inputValue: number;
  setInputValue: React.Dispatch<React.SetStateAction<number>>;
};

const FormControlls = ({ handleSubmit, inputValue, setInputValue }: FormControllsProps) => {
  return (
    <form className="flex items-center gap-2" onSubmit={handleSubmit}>
      <input
        className="ring-primary-600 focus:border-primary-800 rounded border border-slate-500 px-4 py-2 outline-none focus:ring-2"
        type="number"
        name="count"
        value={inputValue}
        onChange={(e) => setInputValue(+e.target.value)}
      />
      <Button>Update Counter</Button>
    </form>
  );
};
