import ActionButton from "./ActionButton";
import styles from "./QuickActions.module.css";

const QuickActions = () => (
  <div className={styles.actions}>
    <ActionButton label="Send Money" />
    <ActionButton label="Add Money" />
    <ActionButton label="Request Money" />
    <ActionButton label="Add Recipient" />
  </div>
);
export default QuickActions;  