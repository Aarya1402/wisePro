import { useState } from "react";
import styles from "./EditJarModal.module.css";

const EditJarModal = ({ open, jar, onClose, onSave }) => {
  const [saved, setSaved] = useState(jar?.saved || 0);
  const [goal, setGoal] = useState(jar?.goal || 0);

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Edit Jar – {jar.name}</h3>
        <p>{jar.month}</p>

        <label>Saved</label>
        <input
          type="number"
          value={saved}
          onChange={(e) => setSaved(+e.target.value)}
        />

        <label>Goal</label>
        <input
          type="number"
          value={goal}
          onChange={(e) => setGoal(+e.target.value)}
        />

        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={() => onSave({ saved, goal })}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditJarModal;
