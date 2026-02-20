import React, { useState } from "react";

function AddStudent() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {

    let err = {};

    if (!form.name) err.name = "Name required";

    if (!form.email.includes("@"))
      err.email = "Invalid Email";

    if (!/^\d{10}$/.test(form.phone))
      err.phone = "10 digits required";

    return err;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const err = validate();

    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    const old =
      JSON.parse(localStorage.getItem("students")) || [];

    const updated = [...old, form];

    localStorage.setItem(
      "students",
      JSON.stringify(updated)
    );

    setSuccess("Student Added!");

    setForm({
      name: "",
      email: "",
      phone: "",
      gender: ""
    });

    setErrors({});
  };

  return (
    <div>

      <h2>Add Student</h2>

      <form className="form" onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <p className="error">{errors.name}</p>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <p className="error">{errors.email}</p>

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <p className="error">{errors.phone}</p>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={form.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>

        </div>

        <button type="submit">
          Submit
        </button>

        <p className="success">{success}</p>

      </form>

    </div>
  );
}

export default AddStudent;