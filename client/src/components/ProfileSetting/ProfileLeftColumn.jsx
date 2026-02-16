import NotificationPreferencesCard from './NotificationPreferencesCard';
import PersonalInfoCard from './PersonalInfoCard';
import styles from './ProfileColumn.module.css';
import SecuritySettingsCard from './SecuritySettingsCard';

export default function ProfileLeftColumn({ user, onUpdateUser }) {
  return (
    <div className={styles.column}>
      <PersonalInfoCard user={user} onUpdateUser={onUpdateUser} />
      <NotificationPreferencesCard user={user} onUpdateUser={onUpdateUser} />
      <SecuritySettingsCard user={user} onUpdateUser={onUpdateUser} />
    </div>
  );
}
