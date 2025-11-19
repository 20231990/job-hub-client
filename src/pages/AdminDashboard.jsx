import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/jobs'; // Make sure your backend runs on port 5000

const Admin = () => {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [editingJobId, setEditingJobId] = useState(null);

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const response = await axios.get(API_URL);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Create or Update a job
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const jobData = { title, company, location };

      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      if (editingJobId) {
        // Update
        await axios.put(`${API_URL}/${editingJobId}`, jobData, config);
        setEditingJobId(null);
      } else {
        // Create
        await axios.post(API_URL, jobData, config);
      }

      setTitle('');
      setCompany('');
      setLocation('');
      fetchJobs();
    } catch (error) {
      console.error('Error creating/updating job:', error);
      alert('Failed to create/update job. Make sure you are logged in as admin.');
    }
  };

  // Delete a job
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job. Make sure you are logged in as admin.');
    }
  };

  // Edit a job
  const handleEdit = (job) => {
    setEditingJobId(job._id);
    setTitle(job.title);
    setCompany(job.company);
    setLocation(job.location);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Admin Panel</h1>
      <h2>{editingJobId ? 'Edit Job' : 'Create Job'}</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <button type="submit">{editingJobId ? 'Update' : 'Create'}</button>
      </form>

      <h2>All Jobs</h2>
      {jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>{job.title}</td>
                <td>{job.company}</td>
                <td>{job.location}</td>
                <td>
                  <button onClick={() => handleEdit(job)} style={{ marginRight: '5px' }}>Edit</button>
                  <button onClick={() => handleDelete(job._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Admin;
