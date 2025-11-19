import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
      
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {job.title}
      </h2>

      <p className="text-gray-700">
        <strong className="text-gray-900">Company:</strong> {job.company}
      </p>

      <p className="text-gray-700">
        <strong className="text-gray-900">Location:</strong> {job.location}
      </p>

      <p className="text-gray-600 mt-2">
        {job.description.slice(0, 100)}...
      </p>

      <Link 
        to={`/jobs/${job._id}`} 
        className="inline-block mt-4 text-blue-600 font-semibold hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
};

export default JobCard;
