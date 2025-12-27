import styles from "./AutoConvertCard.module.css";
const AutoConvertCard = () => (
  <div className={styles.card}>
    <h4>Auto-Convert</h4>
    <p>Automatically convert when rate hits target</p>
    <input disabled value="0.9200" />
  </div>
);
export default AutoConvertCard;
