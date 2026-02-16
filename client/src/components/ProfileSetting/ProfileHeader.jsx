import styles from './ProfileHeader.module.css';
export default function ProfileHeader({ user }) {
  return (
    <div className={styles.profileHeader}>
      <h2>{user.name}</h2>
      <p className={styles.subtitle}>
        Manage your account settings and preferences
      </p>
    </div>
  );
}
