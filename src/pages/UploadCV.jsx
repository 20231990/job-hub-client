import React, { useState } from "react";

const UploadCV = ({ token }) => { // pass token as prop or get from context/localStorage
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a CV to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("cv", file); // must match multer field name

    try {
      const res = await fetch("http://localhost:5000/api/users/upload-cv", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`, // pass JWT here
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("CV uploaded successfully!");
        console.log("Saved file path:", data.cv);
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <form
        onSubmit={handleUpload}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4">Upload Your CV</h2>

        <input
          type="file"
          className="mb-4"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          Upload CV
        </button>
      </form>
    </div>
  );
};

export default UploadCV;
