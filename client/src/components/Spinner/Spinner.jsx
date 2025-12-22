// src/components/Spinner.jsx
import React from 'react';
import './Spinner.module.css'; // Import the spinner CSS for styles

const Spinner = () => {
  return (
    <div className="spinner-container">
      <div className="spinner">Loading</div> 
      {/* <div className="loadingMessage">Loading...</div> Optional loading message */}
    </div>
  );
};

export default Spinner;
