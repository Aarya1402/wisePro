import StatusRow from "./StatusRow";
import cardStyles from "./ProfileCard.module.css";

export default function AccountStatusCard({ user }) {
  return (
    <div className={cardStyles.card}>
      <h3>Account Status</h3>

      <StatusRow
        label="Member since"
        value={new Date(user.createdAt).toLocaleDateString()}
      />

      <StatusRow
        label="Verification Status"
        value={user.emailVerified ? "Verified" : "Unverified"}
        success={user.emailVerified}
      />
    </div>
  );
}
