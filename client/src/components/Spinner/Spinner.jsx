// src/components/Spinner.jsx
import React from 'react';

import styles from './Spinner.module.css'; // Import the spinner CSS for styles

const Spinner = () => {
  return (
    <div className={styles.spinnerContainer}>
      <div className={styles.spinner}></div>
      {/* <div className="loadingMessage">Loading...</div> Optional loading message */}
    </div>
  );
};

export default Spinner;
