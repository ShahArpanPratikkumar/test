import React, { useState } from "react";

function Counter() {
  const [value, setValue] = useState(0);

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

        <button onClick={() => setValue(value + 1)}>
          Increment
        </button>

        <button
          onClick={() => value > 0 && setValue(value - 1)}
        >
          Decrement
        </button>

        <button onClick={() => setValue(0)}>
          Reset
        </button>

      </div>

    </div>
  );
}

export default Counter;