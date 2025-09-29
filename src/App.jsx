import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [students, setStudents] = useState([]);

  // Fetch students
  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    const { data, error } = await supabase.from("students").select("*");
    if (error) console.error(error);
    else setStudents(data);
  }

  // Add student
  async function addStudent() {
    const { error } = await supabase.from("students").insert([{ name, roll }]);
    if (error) console.error(error);
    else {
      setName("");
      setRoll("");
      fetchStudents();
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student App (Supabase)</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <button onClick={addStudent}>Add Student</button>

      <h3>All Students:</h3>
      <ul>
        {students.map((s) => (
          <li key={s.id}>{s.roll} - {s.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
