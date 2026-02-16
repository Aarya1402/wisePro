import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { useState } from 'react';

import { BUDGET_CATEGORIES } from '../../constants/budgetCategoreis';
import styles from './CreateJarModal.module.css';

const getCurrentMonth = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const CreateJarModal = ({ open, onClose, onCreate }) => {
  const [category, setCategory] = useState('');
  const [goal, setGoal] = useState('');
  // The `saved` variable is used in the `handleSubmit` function.
  // The `_setSaved` setter is unused, but correctly prefixed with an underscore and ignored by eslint.
  const [saved, _setSaved] = useState(0);
  const [month] = useState(getCurrentMonth());

  if (!open) return null;

  const handleSubmit = () => {
    if (!category || !goal) return;

    onCreate({
      category,
      goal: Number(goal),
      saved: Number(saved),
      month,
    });

    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.container}>
          <h3>Create Jar</h3>
          <p className={styles.subtext}>Monthly budget setup</p>
        </div>
        <label>Category</label>
        <FormControl fullWidth size="small">
          <Select
            value={category}
            displayEmpty
            onChange={(e) => setCategory(e.target.value)}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 220, // 👈 dropdown height
                },
              },
            }}
          >
            <MenuItem value="" disabled>
              Select category
            </MenuItem>

            {BUDGET_CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat.replaceAll('_', ' ')}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <label>Month</label>
        <input type="month" defaultValue={month} />

        <label>Budget Goal</label>
        <input
          type="number"
          placeholder="Enter goal amount"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />

        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Create Jar</button>
        </div>
      </div>
    </div>
  );
};

export default CreateJarModal;
