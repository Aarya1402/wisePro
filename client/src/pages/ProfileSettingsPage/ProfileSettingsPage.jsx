import DashboardLayout from "../../components/common/DashboardLayout";
import Spinner from "../../components/Spinner/Spinner";
import ProfileHeader from "../../components/ProfileSetting/ProfileHeader";
import ProfileGrid from "../../components/ProfileSetting/ProfileGrid";
import { useEffect, useState } from "react";
import styles from "./ProfileSettingsPage.module.css";
import Toast from "../../components/common/Toast";
import { getUser, updateUser, deleteUser } from "../../api/user.api";

export default function ProfileSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [toastMessage, setToastMessage] = useState("")

  /* ---------------- FETCH USER ---------------- */
  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await getUser();
      console.log(response);
      setUser(response);
    } catch (err) {
      console.error(err);
      alert("Failed to load user");
    } finally {
      setLoading(false);

    }
  };

  /* ---------------- PATCH USER ---------------- */
  const handleUpdateUser = async (payload) => {
    try {
      console.log("called")
      setLoading(true);
      const data = await updateUser(payload); 
      setUser((prev) => ({
        ...prev,
        ...payload,
      }));
      setToastMessage("User updated successfully");
      setTimeout(() => setToastMessage(""), 2000);

    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- DELETE USER ---------------- */
  const handleDeleteUser = async () => {
    const confirmed = window.confirm(
      "Are you sure? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      await deleteUser(); // DELETE /api/user
      setToastMessage("Account Deleted")
      setTimeout(() => {
        setToastMessage("")
        localStorage.removeItem("token");
        window.location.href = "/";
      }, 2000);

    } catch (err) {
      console.error(err);
      alert("Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loaderWrapper">
        <Spinner />
      </div>
    );
  }

  if (!user) return null;

  return (
    <>
      {toastMessage && <Toast message={toastMessage} />}
      <DashboardLayout header="Profile & Settings">
        <div className={styles.profilePage}>
          <ProfileHeader user={user} />
          <ProfileGrid
            user={user}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
          />
        </div>
      </DashboardLayout>
    </>
  );
}
