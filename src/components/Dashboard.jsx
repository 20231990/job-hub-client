import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const token = localStorage.getItem("token"); // get token from localStorage
  const [user, setUser] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Fetch user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setUser(data);
        else alert(data.message);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [token]);

  // Handle CV upload
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!cvFile) return alert("Please select a CV to upload.");

    const formData = new FormData();
    formData.append("cv", cvFile);

    setUploading(true);

    try {
      const res = await fetch("http://localhost:5000/api/users/upload-cv", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("CV uploaded successfully!");
        setUser((prev) => ({ ...prev, cv: data.cv })); // update CV in profile
        setCvFile(null);
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (loadingProfile) return <p className="p-4">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* User Profile */}
      {user && (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mb-6">
          <h2 className="text-2xl font-bold mb-4">My Profile</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.isAdmin ? "Admin" : "User"}</p>
          {user.cv && (
            <p>
              <strong>CV:</strong>{" "}
              <a
                href={`http://localhost:5000/${user.cv}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                View CV
              </a>
            </p>
          )}
        </div>
      )}

      {/* CV Upload */}
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Upload/Update CV</h2>
        <form onSubmit={handleUpload}>
          <input
            type="file"
            className="mb-4"
            onChange={(e) => setCvFile(e.target.files[0])}
          />
          <button
            type="submit"
            className={`w-full py-2 rounded text-white ${
              uploading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload CV"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
