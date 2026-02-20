import React, { useState } from "react";

function Counter() {
  const [value, setValue] = useState(0);

  const increment = () => {
    setValue(value + 1);
  };

  const decrement = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  };

  const reset = () => {
    setValue(0);
  };

  return (
  <div className="counter-box">
    <h2>Counter</h2>

    <h1
      className="counter-value"
      style={{ color: value === 0 ? "#dc2626" : "#16a34a" }}
    >
      {value}
    </h1>

    <div className="counter-buttons">
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  </div>
);
}

export default Counter;