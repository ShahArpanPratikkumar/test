import React, { useState } from "react";

function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [students, setStudents] = useState([]);

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name required";

    if (!form.email.includes("@")) err.email = "Invalid email";

    if (!/^\d{10}$/.test(form.phone))
      err.phone = "Phone must be 10 digits";

    return err;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();

    if (Object.keys(err).length > 0) {
      setErrors(err);
      setSuccess("");
      return;
    }

    const oldData = JSON.parse(localStorage.getItem("students")) || [];

    const newStudent = { ...form };

    const updated = [...oldData, newStudent];

    localStorage.setItem("students", JSON.stringify(updated));

    setStudents(updated);

    setSuccess("Student Added Successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
    });

    setErrors({});
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <p className="error">{errors.name}</p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <p className="error">{errors.email}</p>

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <p className="error">{errors.phone}</p>

        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
              checked={form.gender === "Male"}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
              checked={form.gender === "Female"}
            />
            Female
          </label>
        </div>

        <button type="submit">Submit</button>

        <p className="success">{success}</p>
      </form>

      {/* Bonus Display */}
      <h3>Recently Added</h3>

      {students.map((s, i) => (
        <p key={i}>
          {s.name} - {s.email}
        </p>
      ))}
    </div>
  );
}

export default AddStudent;