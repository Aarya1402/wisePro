import { useEffect, useState } from 'react';

import { deleteUser, getUser, updateUser } from '../../api/user.api';
import DashboardLayout from '../../components/common/DashboardLayout';
import ProfileGrid from '../../components/ProfileSetting/ProfileGrid';
import ProfileHeader from '../../components/ProfileSetting/ProfileHeader';
import Spinner from '../../components/Spinner/Spinner';
import { useToast } from '../../context/ToastContext';
import styles from './ProfileSettingsPage.module.css';

export default function ProfileSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const { showErrorToast, showSuccessToast } = useToast();

  /* ---------------- FETCH USER ---------------- */
  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await getUser();
      setUser(response);
    } catch (err) {
      console.error(err);
      showErrorToast('Failed to load user profile');
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- PATCH USER ---------------- */
  const handleUpdateUser = async (payload) => {
    try {
      setLoading(true);
      const data = await updateUser(payload);
      setUser((prev) => ({
        ...prev,
        ...payload,
      }));
      if (data) {
        showSuccessToast('Profile updated successfully');
      }
    } catch (err) {
      console.error(err);
      showErrorToast('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- DELETE USER ---------------- */
  const handleDeleteUser = async () => {
    const confirmed = window.confirm(
      'Are you sure? This action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      await deleteUser(); // DELETE /api/user
      showSuccessToast('Account deleted successfully');
      setTimeout(() => {
        localStorage.removeItem('token');
        window.location.href = '/';
      }, 2000);
    } catch (err) {
      console.error(err);
      showErrorToast('Failed to delete account');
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
  );
}
