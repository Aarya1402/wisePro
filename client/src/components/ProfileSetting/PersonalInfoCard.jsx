import { useState } from "react";
import styles from "./PersonalInfoCard.module.css"
import cardStyles from "./ProfileCard.module.css"
import btn from "./buttons.module.css"
export default function PersonalInfoCard({ user, onUpdateUser }) {
  const [form, setForm] = useState({
    name: user.name,
    city: user.city || "",
  });

  const handleSave = () => {
    onUpdateUser(form); 
  };

  return (
    <div className={cardStyles.card}>
      <h3>Personal Information</h3>

      <div className={styles.profileForm}>
        <label>
          Full Name
          <input
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </label>


        <label>
          City
          <input
            value={form.city}
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
          />
        </label>

        <button
          className={btn.btnPrimary}
          onClick={handleSave}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
