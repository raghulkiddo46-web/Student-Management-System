
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const registerStudent = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !department.trim() || !year) {
      alert("Please fill all fields");
      return;
    }

    const duplicate = students.some(
      (s) =>
        s.email.toLowerCase() === email.trim().toLowerCase() &&
        s.id !== editId
    );

    if (duplicate) {
      alert("Email already registered");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, name, email, department, year }
            : s
        )
      );
      setEditId(null);
    } else {
      setStudents([
        ...students,
        {
          id: Date.now(),
          name: name.trim(),
          email: email.trim(),
          department: department.trim(),
          year,
        },
      ]);
    }

    setName("");
    setEmail("");
    setDepartment("");
    setYear("");
  };

  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setYear(student.year);
    setEditId(student.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));

      if (editId === id) {
        setEditId(null);
        setName("");
        setEmail("");
        setDepartment("");
        setYear("");
      }
    }
  };

  const filteredStudents = students.filter((s) =>
    [s.name, s.email, s.department, s.year]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const countYear = (selectedYear) =>
    students.filter((s) => s.year === selectedYear).length;

  return (
    <div className="app">
      <h1>Student Management System</h1>
      <p className="subtitle">Welcome to Student Registration Portal</p>

      <div className="stats">
        <div>
          <h2>Total Students</h2>
          <p>{students.length}</p>
        </div>

        {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((y) => (
          <div key={y}>
            <h2>{y}</h2>
            <p>{countYear(y)}</p>
          </div>
        ))}
      </div>

      <div className="form-container">
        <h2>{editId !== null ? "Edit Student" : "Student Registration"}</h2>

        <form onSubmit={registerStudent}>
          <input
            type="text"
            placeholder="Enter Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Enter Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <button type="submit">
            {editId !== null ? "Update Student" : "Register Student"}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName("");
                setEmail("");
                setDepartment("");
                setYear("");
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <h2 className="registered-title">Registered Students</h2>

      <input
        className="search"
        type="search"
        placeholder="Search by name, email or department"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>
                    <button onClick={() => editStudent(student)}>
                      Edit
                    </button>

                    <button onClick={() => deleteStudent(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
