import ProfileLeftColumn from "./ProfileLeftColumn";
import ProfileRightColumn from "./ProfileRightColumn";
import styles from "./ProfileGrid.module.css"
export default function ProfileGrid({ user, onUpdateUser,onDeleteUser}) {
  return (
    <div className={styles.profileGrid}>
      <div className={styles.profileLeft}>
             <ProfileLeftColumn
          user={user}
          onUpdateUser={onUpdateUser}
        />
      </div>

      <div className={styles.profileRight}>
         <ProfileRightColumn
          user={user}
          onDeleteUser={onDeleteUser}
        />
      </div>
    </div>
  );
}
