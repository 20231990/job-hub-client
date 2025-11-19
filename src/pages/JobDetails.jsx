import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getJobById } from '../services/jobService';

const JobDetails = () => {
  const { id } = useParams(); // Get job ID from URL
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await getJobById(id);
        setJob(data);
      } catch (error) {
        console.error('Error fetching job details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div>
        <Navbar />
        <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading job details...</p>
        <Footer />
      </div>
    );
  }

  if (!job) {
    return (
      <div>
        <Navbar />
        <p style={{ textAlign: 'center', marginTop: '50px' }}>Job not found.</p>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1>{job.title}</h1>
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Description:</strong></p>
        <p>{job.description}</p>
        <p><strong>Requirements:</strong></p>
        <p>{job.requirements}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
      </div>
      <Footer />
    </div>
  );
};

export default JobDetails;
