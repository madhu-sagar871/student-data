import './App.css';
import './CreateStudent.css';
import { useState } from 'react';
import { CreateStudentForm } from './createStudentForm';

export const CreateStudent = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");

  const handlerSubmit = (e) => {
    e.preventDefault();

    // ✅ Step 1: Check for blank fields
    if (!id.trim() || !name.trim() || !place.trim() || !phone.trim()) {
      alert("⚠️ Please fill in all fields before saving!");
      return; // stop the form submission
    }

    // ✅ Step 2: Prepare data
    const data = { id, name, place, phone };

    // ✅ Step 3: Save data to JSON server
    fetch("http://localhost:8000/students", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-type": "application/json"
      },
      body: JSON.stringify(data)
    })
      .then((result) => result.json())
      .then((resp) => {
        console.log("Saved:", resp);
        alert("✅ Student data has been saved successfully!");

        // ✅ Step 4: Clear the form
        setId("");
        setName("");
        setPlace("");
        setPhone("");
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("❌ Failed to save data. Please try again.");
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "id") setId(value);
    if (name === "name") setName(value);
    if (name === "place") setPlace(value);
    if (name === "phone") setPhone(value);
  };

  return (
    <>
      <div className="container2">
        <h1>Add New Student</h1>
      </div>

      <div className="createStudent">
        <CreateStudentForm
          id={id}
          name={name}
          place={place}
          phone={phone}
          onChange={handleChange}
          onSubmit={handlerSubmit}
        />
      </div>
      
    </>
  );
};

export default CreateStudent;
