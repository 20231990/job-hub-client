import React from 'react';

const Admin = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Admin Panel</h1>
      <p>Welcome, Admin! You can create, update, and delete jobs here.</p>

      <div style={{ marginTop: '20px' }}>
        <button style={{ marginRight: '10px' }}>Create Job</button>
        <button style={{ marginRight: '10px' }}>Update Job</button>
        <button>Delete Job</button>
      </div>
    </div>
  );
};

export default Admin;
