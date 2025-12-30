import cardStyles from "./ProfileCard.module.css";
import btn from "./buttons.module.css";
import styles from "./DangerZoneCard.module.css";

export default function DangerZoneCard({ onDeleteUser }) {
  return (
    <div className={`${cardStyles.card} ${styles.danger}`}>
      <h3>Danger Zone</h3>
      <p className={styles.description}>
        Once you delete your account, there is no going back.
      </p>

      <button
        className={btn.btnDanger}
        onClick={onDeleteUser}   // 🔥 DELETE happens here
      >
        Delete Account
      </button>
    </div>
  );
}

