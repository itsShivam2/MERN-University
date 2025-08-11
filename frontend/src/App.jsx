import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const fetchStudents = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/students`);
    const data = await res.json();
    setStudents(data);
  };

  const addStudent = async () => {
    await fetch(`${import.meta.env.VITE_API_BASE_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age })
    });
    setName("");
    setAge("");
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(`${import.meta.env.VITE_API_BASE_URL}/students/${id}`, {
      method: "DELETE"
    });
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Student Management</h1>
      
      <div className="mb-4 flex gap-2">
        <input 
          className="border p-2 flex-1" 
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          className="border p-2 w-20" 
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4 py-2" onClick={addStudent}>
          Add
        </button>
      </div>

      <ul>
        {students.map((s) => (
          <li key={s._id} className="flex justify-between border-b py-2">
            <span>{s.name} ({s.age})</span>
            <button className="text-red-500" onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
