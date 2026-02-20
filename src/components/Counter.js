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
    <div>
      <h2>Counter</h2>

      <h1 style={{ color: value === 0 ? "red" : "green" }}>
        {value}
      </h1>

      <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;