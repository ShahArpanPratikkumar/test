import React, { useState, useEffect } from "react";

function Students() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("API Failed");
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>

      <h2>All Students</h2>

      <div className="card-container">

        {users.map(user => (

          <div
            className="card"
            key={user.id}

            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();

              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;

              const cx = rect.width / 2;
              const cy = rect.height / 2;

              card.style.transform =
                `rotateX(${(y - cy)/15}deg) rotateY(${(cx - x)/15}deg)`;
            }}

            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "rotateX(0) rotateY(0)";
            }}

          >

            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.address.city}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Students;