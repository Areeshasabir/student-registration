import React, { useState, useEffect } from "react";
import "./Greeting.css";

const Greeting = () => {
  const [formData, setFormData] = useState({ name: "", age: "", roll: "" });
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.age && formData.roll) {
      setStudents([...students, formData]);
      setFormData({ name: "", age: "", roll: "" });
    }
  };

  const handleDelete = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h1>Student Registration</h1>
      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Name" required
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="number"
          name="age"
          placeholder="Age" required
          value={formData.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="roll"
          placeholder="Roll Number" required
          value={formData.roll}
          onChange={handleChange}
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="cards-container">
        {students.map((student, index) => (
          <div className="card" key={index}>
            <h3>{student.name}</h3>
            <p>Age: {student.age}</p>
            <p>Roll No: {student.roll}</p>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Greeting;

