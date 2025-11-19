import React, { useEffect, useState } from "react";

const AdminCVList = () => {
  const [cvs, setCvs] = useState([]);

  useEffect(() => {
    const fetchCVs = async () => {
      const res = await fetch("http://localhost:5000/api/cv/list");
      const data = await res.json();
      setCvs(data);
    };

    fetchCVs();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Uploaded CVs</h1>

      {cvs.length === 0 ? (
        <p>No CVs uploaded yet.</p>
      ) : (
        <ul className="space-y-3">
          {cvs.map((cv, index) => (
            <li key={index} className="bg-gray-100 p-3 rounded shadow">
              <a
                className="text-blue-600 underline"
                href={`http://localhost:5000${cv.url}`}
                target="_blank"
                rel="noreferrer"
              >
                {cv.file}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminCVList;
