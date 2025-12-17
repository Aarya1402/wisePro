import styles from "./Input.module.css";

const Input = ({ label, error, register, name, ...props }) => {
  return (
    <div className={styles.field}>
      <label>{label}</label>
      <input {...register(name)} {...props} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default Input;
