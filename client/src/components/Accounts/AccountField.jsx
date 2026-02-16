import { useState } from 'react';

import styles from './AccountField.module.css';

const AccountField = ({ label, value, copy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);

      // ✅ ADD HERE
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <div className={styles.field}>
      <span className={styles.label}>{label}</span>

      <div className={styles.valueRow}>
        <span>{value}</span>

        {copy && (
          <button
            className={styles.copy}
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? 'Copied!' : '⧉'}
          </button>
        )}
      </div>
    </div>
  );
};

export default AccountField;
