import { useCallback, useState } from 'react';

import { updateUser } from '../../api/user.api';
import styles from './rows.module.css';

export default function ToggleRow({ user, label }) {
  const [enabled, setEnabled] = useState(user.emailNotifications);
  // eslint-disable-next-line no-unused-vars
  const [saving, setSaving] = useState(false);

  const handleChange = useCallback(async (value) => {
    // ✅ Optimistic UI (no re-render outside this component)
    setEnabled(value);
    setSaving(true);

    try {
      // ✅ DIRECT DB UPDATE (no parent call)
      await updateUser({
        emailNotifications: value,
      });
    } catch (err) {
      console.error('Failed to update notification setting', err);

      // ❌ rollback if API fails
      setEnabled((prev) => !prev);
    } finally {
      setSaving(false);
    }
  }, []);

  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>

      <label className={styles.switch}>
        <input
          type="checkbox"
          defaultChecked={enabled}
          onChange={(e) => handleChange(e.target.checked)}
        />
        <span className={styles.slider} />
      </label>
    </div>
  );
}
