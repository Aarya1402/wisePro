import styles from "./EmailSentCard.module.css";

const EmailSentCard = ({ email }) => {
  return (
    <div className={styles.container}>
      <h3>Verify your email</h3>
      <p>
        A verification link has been sent to <b>{email}</b>.
        <br />
        Please verify your email to continue.
      </p>
    </div>
  );
};

export default EmailSentCard;
