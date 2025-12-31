import SettingRow from "./SettingRow";
import cardStyles from "./ProfileCard.module.css";
import btn from "./buttons.module.css";
import ChangePasswordModal from "./ChangePasswordModal";
import { useState } from "react"

export default function SecuritySettingsCard({ user, onUpdateUser }) {
  const [open, setOpen] = useState(false);
  const handleMfaToggle = () => {
    onUpdateUser({
      mfaEnabled: !user.mfaEnabled, 
    });
  };
  return (
    <>
      <div className={cardStyles.card}>
        <h3>Security</h3>

        <SettingRow
          title="Two-Factor Authentication"
          description="Add an extra layer of security"
          action={
            <button className={btn.btnSecondary}  onClick={handleMfaToggle} >
              {user.mfaEnabled ? "Enabled" : "Enable"}
            </button>
          }
        />

        <SettingRow
          title="Change Password"
          description="Update your password regularly"
          action={
            <button
              className={btn.btnSecondary}
              onClick={() => setOpen(true)}
            >
              Change
            </button>
          }
        />
      </div>
      {open && <ChangePasswordModal onClose={() => setOpen(false)} />}
    </>
  );
}
