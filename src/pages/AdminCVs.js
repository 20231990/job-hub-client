import React, { useEffect, useState } from "react";

const AdminCV = () => {
  const [cvs, setCvs] = useState([]);

  useEffect(() => {
    const fetchCVs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/cv/all");
        const data = await res.json();
        console.log("CV DATA:", data);

        // Ensure array
        setCvs(data.cvs || data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCVs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Uploaded CVs</h1>

      {cvs.length === 0 ? (
        <p>No CVs uploaded yet.</p>
      ) : (
        <ul className="space-y-2">
          {cvs.map((cv, index) => (
            <li
              key={index}
              className="bg-white p-4 rounded shadow flex justify-between items-center"
            >
              <span>{cv.name}</span>
              <a
                href={`http://localhost:5000${cv.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Download
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminCV;
