import { useState } from "react";
import styles from "./ChangePasswordModal.module.css";
import { changePassword } from "../../api/user.api";
import { useNavigate } from "react-router-dom"
import Toast from "../common/Toast"
export default function ChangePasswordModal({ onClose }) {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const[message, setMessage] = useState("");
  const handleSubmit = async () => {
    setError("");

    if (form.newPassword !== form.confirmNewPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await changePassword(form);
      
      setMessage("Password changed successfully. Please login again");
    
      setTimeout(() =>{ 
        onClose();
        localStorage.removeItem("token");
        navigate("/");
      }, 2000);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.backdrop} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <h3>Change Password</h3>

          <input
            type="password"
            placeholder="Current password"
            value={form.currentPassword}
            onChange={(e) =>
              setForm({ ...form, currentPassword: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="New password"
            value={form.newPassword}
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={form.confirmNewPassword}
            onChange={(e) =>
              setForm({ ...form, confirmNewPassword: e.target.value })
            }
          />

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button onClick={onClose} className={styles.cancel}>
              Cancel
            </button>
            <button onClick={handleSubmit} disabled={loading}>
              {loading ? "Saving..." : "Change Password"}
            </button>
          </div>
          {message && <p>{message}</p>}
        </div>
      </div>

    </>
  );
}
