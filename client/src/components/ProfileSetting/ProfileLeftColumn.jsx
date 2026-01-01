import PersonalInfoCard from "./PersonalInfoCard";
import NotificationPreferencesCard from "./NotificationPreferencesCard";
import SecuritySettingsCard from "./SecuritySettingsCard";
import styles from "./ProfileColumn.module.css";

export default function ProfileLeftColumn({ user, onUpdateUser }) {
  return (
    <div className={styles.column}>
      <PersonalInfoCard user={user} onUpdateUser={onUpdateUser}/>
      <NotificationPreferencesCard defaultChecked={user.emailNotifications} onUpdateUser={onUpdateUser}/>
      <SecuritySettingsCard user={user} onUpdateUser={onUpdateUser} />
    </div>
  );
}
