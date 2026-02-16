import AccountStatusCard from './AccountStatusCard';
import DangerZoneCard from './DangerZoneCard';
import styles from './ProfileGrid.module.css';
import QuickActionsCard from './QuickActionsCard';

export default function ProfileRightColumn({ user, onDeleteUser }) {
  return (
    <div className={styles.profileRight}>
      <AccountStatusCard user={user} />
      {/* <QuickActionsCard /> */}
      <DangerZoneCard onDeleteUser={onDeleteUser} />
    </div>
  );
}
