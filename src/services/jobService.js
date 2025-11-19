import axios from 'axios';

const API_URL = 'http://localhost:5000/api/jobs';

// Fetch all jobs
export const getJobs = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Fetch a single job by ID
export const getJobById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Apply for a job
export const applyJob = async (jobId) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('User not logged in');

  const response = await axios.post(
    `${API_URL}/${jobId}/apply`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
};

// ================== Admin CRUD Operations ==================

// Create a new job (Admin only)
export const createJob = async (jobData) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Admin not logged in');

  const response = await axios.post(API_URL, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Update an existing job (Admin only)
export const updateJob = async (jobId, jobData) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Admin not logged in');

  const response = await axios.put(`${API_URL}/${jobId}`, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Delete a job (Admin only)
export const deleteJob = async (jobId) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Admin not logged in');

  const response = await axios.delete(`${API_URL}/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
