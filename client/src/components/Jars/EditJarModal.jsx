import { useEffect, useState } from 'react';

import styles from './EditJarModal.module.css';

const EditJarModal = ({ open, jar, onClose, onSave }) => {
  const [saved, setSaved] = useState(0);
  const [goal, setGoal] = useState(0);
  useEffect(() => {
    if (jar) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSaved(jar.saved);
      setGoal(jar.goal);
    }
  }, [jar]);
  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Edit Jar {jar.name}</h3>
        <p>{jar.month}</p>

        <label>Saved</label>
        <input
          type="number"
          value={saved}
          onChange={(e) => setSaved(+e.target.value)}
          disabled
        />

        <label>Limit</label>
        <input
          type="number"
          value={goal}
          onChange={(e) => setGoal(+e.target.value)}
        />

        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={() => onSave({ saved, goal, id: jar.id })}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditJarModal;
