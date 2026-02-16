import styles from './Button.module.css';

const Button = ({ text, disabled = false, type = 'button', ...rest }) => {
  return (
    <button className={styles.button} disabled={disabled} type={type} {...rest}>
      {text}
    </button>
  );
};

export default Button;
