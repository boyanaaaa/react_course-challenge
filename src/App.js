import "./styles.css";
import { useState } from "react";

export default function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);

  function addDays(date, days) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    return newDate;
  }

  const todayDate = new Date();
  const days = count;
  const newDate = addDays(todayDate, days);

  return (
    <div>
      <div className="block">
        <button onClick={() => setStep(step - 1)}>-</button>
        <p>Step: {step} </p>
        <button onClick={() => setStep(step + 1)}>+</button>
      </div>
      <div className="block">
        <button onClick={() => setCount(count - 1)}>-</button>
        <p>Count: {count} </p>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <p>
        {count === 0
          ? "Today is"
          : count > 0
          ? `${count} days from today is`
          : `${count} days ago was`}
      </p>
      <p>{newDate.toDateString()}</p>
    </div>
  );
}
