import { useState, useCallback } from "react";
import ToggleRow from "./ToggleRow";
import cardStyles from "./ProfileCard.module.css";

export default function NotificationPreferencesCard({ user, onUpdateUser }) {

  return (
    <div className={cardStyles.card}>
      <h3>Notification Preferences</h3>

      <ToggleRow
        label="Email Notifications"
        user = {user}
      />
    </div>
  );
}
