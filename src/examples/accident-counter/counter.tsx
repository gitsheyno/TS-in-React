import { Card } from '$/common/components/card';
import { useReducer, useState, type ActionDispatch, type ComponentPropsWithoutRef } from 'react';
import { Button } from './button';
import { counterReducer, initialState, type CounterAction } from './counter-reducer';

export const Counter = () => {
  const [count, dispatch] = useReducer(counterReducer, initialState);

  dispatch({ type: 'set-count', payload: 0 });
  // function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  //   e.preventDefault();
  //   const formData = new FormData(e.currentTarget);
  //   const newCount = Number(formData.get('count'));
  //   setCount(newCount);
  // }
  return (
    <Card className="border-primary-500 flex w-2/3 flex-col items-center gap-8">
      <h1>Days Since the Last Accident</h1>
      <p className="text-6xl">{count.count}</p>
      <CounterControlls dispatch={dispatch} />
      <FormControlls dispatch={dispatch} />
    </Card>
  );
};

// type CounterControllsProps = {
//   // setCount: (count: number | ((previous: number) => void) /** extra works */) => void;
//   setCount: React.Dispatch<React.SetStateAction<number>>; // Better way
// };
type DispatchCountAction = {
  dispatch: ActionDispatch<[action: CounterAction]>;
};

const CounterControlls = ({ dispatch }: DispatchCountAction) => {
  return (
    <div className="flex gap-2">
      <Button onClick={() => dispatch({ type: 'increment' })}>➖ Decrement</Button>
      <Button onClick={() => dispatch({ type: 'set-count', payload: 0 })}>🔁 Reset</Button>
      <Button onClick={() => dispatch({ type: 'decrement' })}>➕ Increment</Button>
    </div>
  );
};

// interface FormControllsProps extends ComponentPropsWithoutRef<'form'> {
//   layout?: 'horizontal' | 'vertical';
// }

const FormControlls = ({ dispatch }: { dispatch: ActionDispatch<[action: CounterAction]> }) => {
  const [inputValue, setInputValue] = useState(0);

  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        dispatch({ type: 'set-count', payload: inputValue });
      }}
    >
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
