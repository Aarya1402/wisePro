import { useRef } from "react";
import styles from "./OtpInput.module.css";

const OtpInput = ({ value, onChange }) => {
  const inputsRef = useRef([]);

  const handleChange = (index, e) => {
    const digit = e.target.value.replace(/\D/, "");
    const newValue = value.split("");
    newValue[index] = digit;
    onChange(newValue.join(""));

    if (digit && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleBackspace = (index, e) => {
    if (!value[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  return (
    <div className={styles.otp}>
      {[...Array(6)].map((_, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          maxLength="1"
          value={value[i] || ""}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => e.key === "Backspace" && handleBackspace(i, e)}
        />
      ))}
    </div>
  );
};

export default OtpInput;
