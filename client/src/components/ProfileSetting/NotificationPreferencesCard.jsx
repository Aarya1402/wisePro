import ToggleRow from "./ToggleRow";
import cardStyles from "./ProfileCard.module.css";

export default function NotificationPreferencesCard({onUpdateUser,defaultChecked}) {
  return (
    <div className={cardStyles.card}>
      <h3>Notification Preferences</h3>

      <ToggleRow label="Email Notifications" defaultChecked={defaultChecked} onUpdateUser={onUpdateUser} />
    </div>
  );
}
