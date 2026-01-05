import { useState, useCallback } from "react";
import SettingRow from "./SettingRow";
import ChangePasswordModal from "./ChangePasswordModal";
import { updateUser } from "../../api/user.api";
import cardStyles from "./ProfileCard.module.css";
import btn from "./buttons.module.css";

export default function SecuritySettingsCard({ user }) {
  const [open, setOpen] = useState(false);

  // ✅ local state (no full reload)
  const [mfaEnabled, setMfaEnabled] = useState(user.mfaEnabled);
  const [saving, setSaving] = useState(false);

  const handleMfaToggle = useCallback(async () => {
    const nextValue = !mfaEnabled;

    // optimistic UI update
    setMfaEnabled(nextValue);
    setSaving(true);

    try {
      await updateUser({
        mfaEnabled: nextValue, // ✅ boolean only
      });
    } catch (err) {
      console.error("Failed to update MFA", err);
      setMfaEnabled(!nextValue); // rollback on failure
    } finally {
      setSaving(false);
    }
  }, [mfaEnabled]);

  return (
    <>
      <div className={cardStyles.card}>
        <h3>Security</h3>

        <SettingRow
          title="Two-Factor Authentication"
          description="Add an extra layer of security"
          action={
            <button
              className={btn.btnSecondary}
              onClick={handleMfaToggle}
              disabled={saving}
            >
              {mfaEnabled ? "Enabled" : "Enable"}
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
