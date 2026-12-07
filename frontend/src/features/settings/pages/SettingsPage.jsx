import { useState } from "react";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Card from "../../../components/ui/Card.jsx";
import { useAppDispatch } from "../../../app/hooks.js";
import { useAuth } from "../../auth/authHooks.js";
import { setUser } from "../../auth/authSlice.js";
import ProfileForm from "../components/ProfileForm.jsx";
import PasswordForm from "../components/PasswordForm.jsx";
import { settingsApi } from "../settingsApi.js";
import { getErrorMessage } from "../../../lib/axios.js";
import { formatDate } from "../../../utils/date.js";

export default function SettingsPage() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleProfile = async (values) => {
    try {
      setProfileLoading(true);
      setError("");
      setNotice("");
      const updated = await settingsApi.updateProfile(user.id, values);
      dispatch(setUser(updated));
      setNotice("Profile updated successfully.");
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePassword = async (password) => {
    try {
      setPasswordLoading(true);
      setError("");
      setNotice("");
      await settingsApi.updateProfile(user.id, { password });
      setNotice("Password updated successfully.");
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account details and security." />

      {notice && <div className="alert alert-info mb-3">{notice}</div>}

      <div className="grid-2" style={{ alignItems: "start" }}>
        <Card title="Profile details">
          <ProfileForm
            user={user}
            onSubmit={handleProfile}
            loading={profileLoading}
            error={error}
          />
        </Card>

        <div className="stack">
          <Card title="Account">
            <div className="detail-list">
              <div className="detail-item">
                <span className="detail-label">Role</span>
                <span className="detail-value">{user?.role}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Member since</span>
                <span className="detail-value">{formatDate(user?.createdAt)}</span>
              </div>
            </div>
          </Card>

          <Card title="Change password">
            <PasswordForm
              onSubmit={handlePassword}
              loading={passwordLoading}
              error={error}
            />
          </Card>
        </div>
      </div>
    </>
  );
}
