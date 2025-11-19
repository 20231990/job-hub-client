import React, { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, User, Briefcase, Save, Image as ImageIcon, Settings, LogOut } from "lucide-react";

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("overview");

  const toggleDark = () => setDarkMode(!darkMode);

  const menuItems = [
    { key: "overview", label: "Overview", icon: <User/> },
    { key: "applied", label: "Applied Jobs", icon: <Briefcase/> },
    { key: "saved", label: "Saved Jobs", icon: <Save/> },
    { key: "upload", label: "Upload Profile Picture", icon: <ImageIcon/> },
    { key: "edit", label: "Edit Profile", icon: <Settings/> },
    { key: "admin", label: "Admin Dashboard", icon: <Settings/> }
  ];

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen flex`}> 
      {/* SIDEBAR */}
      <motion.div initial={{ x: -100 }} animate={{ x: 0 }} className={`w-64 p-5 shadow-xl ${darkMode ? "bg-gray-800" : "bg-white"}`}> 
        <h2 className="text-2xl font-bold mb-6">JobHub</h2>
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.key} onClick={() => setActivePage(item.key)} className={`cursor-pointer flex items-center space-x-3 p-3 rounded-xl ${activePage === item.key ? "bg-blue-500 text-white" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"}`}> 
              {item.icon}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>

        <button onClick={toggleDark} className="mt-10 flex items-center space-x-3 p-3 rounded-xl bg-black text-white w-full justify-center"> 
          {darkMode ? <Sun /> : <Moon />} 
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <button className="mt-5 flex items-center space-x-3 p-3 rounded-xl bg-red-500 text-white w-full justify-center"> 
          <LogOut />
          <span>Logout</span>
        </button>
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10">
        {activePage === "overview" && <Overview/>}
        {activePage === "applied" && <AppliedJobs/>}
        {activePage === "saved" && <SavedJobs/>}
        {activePage === "upload" && <UploadProfile/>}
        {activePage === "edit" && <EditProfile/>}
        {activePage === "admin" && <AdminDashboard/>}
      </div>
    </div>
  );
}

/* ---------- PAGE COMPONENTS ---------- */
function Overview() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-4">Welcome to Your Dashboard</h1>
      <p className="text-lg">Manage your jobs, profile and explore more features.</p>
    </motion.div>
  );
}

function AppliedJobs() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-4">Applied Jobs</h1>
      <p>No jobs applied yet.</p>
    </motion.div>
  );
}

function SavedJobs() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-4">Saved Jobs</h1>
      <p>No saved jobs yet.</p>
    </motion.div>
  );
}

function UploadProfile() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4"> 
      <h1 className="text-2xl font-bold">Upload Profile Picture</h1>
      <input type="file" className="p-3 border rounded-xl" />
      <button className="p-3 bg-blue-500 text-white rounded-xl">Upload</button>
    </motion.div>
  );
}

function EditProfile() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4"> 
      <h1 className="text-2xl font-bold">Edit Profile</h1>
      <input type="text" placeholder="Full Name" className="p-3 border rounded-xl w-full" />
      <input type="email" placeholder="Email" className="p-3 border rounded-xl w-full" />
      <button className="p-3 bg-green-500 text-white rounded-xl">Save Changes</button>
    </motion.div>
  );
}

function AdminDashboard() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}> 
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <p>Manage users, jobs, and system settings.</p>
    </motion.div>
  );
}
