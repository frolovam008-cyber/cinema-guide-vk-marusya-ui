import React from "react";
import Profile from "../../components/Profile/Profile";
import "./ProfilePage.scss";

export const ProfilePage: React.FC = () => {
  return (
    <div className="profile">
      <h2 className="profile__title">Мой аккаунт</h2>
      <Profile />
    </div>
  );
};

export default Profile;
