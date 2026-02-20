import React, { useState, useEffect } from "react";

function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));

    if (data) {
      setCount(data.length);
    }
  }, []);

  return (
    <div>
      <h1>Student Portal</h1>

      {count === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <p>Total Students: {count}</p>
      )}
    </div>
  );
}

export default Home;