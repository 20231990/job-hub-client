import React, { useState } from "react";
import { useParams } from "react-router-dom";

const ApplyJob = () => {
  const { jobId } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cv, setCv] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cv) return alert("Please upload a CV");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("cv", cv);

    const res = await fetch(`http://localhost:5000/api/apply/${jobId}`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) alert("Application sent!");
    else alert(data.message);
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 w-full max-w-md rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Apply for Job</h1>

        <input
          type="text"
          className="border w-full p-2 mb-3"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          className="border w-full p-2 mb-3"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input type="file" className="mb-4" onChange={(e) => setCv(e.target.files[0])} />

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default ApplyJob;
