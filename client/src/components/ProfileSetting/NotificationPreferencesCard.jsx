import { useState } from 'react';

import styles from './ProfileCard.module.css';
import SettingRow from './SettingRow.jsx';
import ToggleRow from './ToggleRow.jsx';

// eslint-disable-next-line no-unused-vars
const NotificationPreferencesCard = ({ user, onUpdateUser }) => {
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);

  return (
    <div className={styles.card}>
      <h3>Notification Preferences</h3>

      <ToggleRow label="Email Notifications" user={user} />
    </div>
  );
};

export default NotificationPreferencesCard;
