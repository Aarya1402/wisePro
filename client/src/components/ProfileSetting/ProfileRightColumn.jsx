import AccountStatusCard from "./AccountStatusCard";
import QuickActionsCard from "./QuickActionsCard";
import DangerZoneCard from "./DangerZoneCard";
import styles from "./ProfileGrid.module.css";

export default function ProfileRightColumn({ user,onDeleteUser }) {
  return (
    <div className={styles.profileRight}>
      <AccountStatusCard user={user} />
      {/* <QuickActionsCard /> */}
      <DangerZoneCard onDeleteUser={onDeleteUser} />
    </div>
  );
}
