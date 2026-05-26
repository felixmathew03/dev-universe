import { useState } from "react";
import posthog from '../posthog';
import { useNavigate } from "react-router-dom";
import * as Sentry from "@sentry/react";

export default function Settings() {

  const navigate = useNavigate();

  const [profileData, setProfileData] =
    useState({
      username: "",
      email: "",
    });

  const [passwordData, setPasswordData] =
    useState({
      currentPassword: "",
      newPassword: "",
    });


  // PROFILE CHANGE
  const handleProfileChange = (e) => {

    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };


  // PASSWORD CHANGE
  const handlePasswordChange = (e) => {

    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };


  // UPDATE PROFILE
  const updateProfile = (e) => {

    e.preventDefault();

    console.log(profileData);

    alert("Profile updated!");
  };


  // CHANGE PASSWORD
  const changePassword = (e) => {

    e.preventDefault();

    console.log(passwordData);

    alert("Password changed!");
  };


  // LOGOUT
  const logout = () => {
    posthog.capture("user_logged_out");
    posthog.reset();
    Sentry.setUser(null);
    localStorage.removeItem("token");
    navigate("/login");
  };


  return (
    <div className="space-y-10">

      {/* PAGE HEADER */}
      <div>

        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-gray-400 mt-3">
          Manage your account preferences
        </p>

      </div>


      {/* PROFILE SETTINGS */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Profile Settings
        </h2>


        <form
          onSubmit={updateProfile}
          className="space-y-5"
        >

          {/* USERNAME */}
          <div>

            <label className="text-gray-400 block mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={profileData.username}
              onChange={handleProfileChange}
              className="w-full bg-[#1f2937] border border-gray-700 px-4 py-3 rounded-2xl outline-none focus:border-indigo-500"
            />

          </div>


          {/* EMAIL */}
          <div>

            <label className="text-gray-400 block mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={profileData.email}
              onChange={handleProfileChange}
              className="w-full bg-[#1f2937] border border-gray-700 px-4 py-3 rounded-2xl outline-none focus:border-indigo-500"
            />

          </div>


          {/* BUTTON */}
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-2xl"
          >
            Save Changes
          </button>

        </form>

      </div>


      {/* PASSWORD SETTINGS */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Security
        </h2>


        <form
          onSubmit={changePassword}
          className="space-y-5"
        >

          {/* CURRENT PASSWORD */}
          <div>

            <label className="text-gray-400 block mb-2">
              Current Password
            </label>

            <input
              type="password"
              name="currentPassword"
              placeholder="Current password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className="w-full bg-[#1f2937] border border-gray-700 px-4 py-3 rounded-2xl outline-none focus:border-indigo-500"
            />

          </div>


          {/* NEW PASSWORD */}
          <div>

            <label className="text-gray-400 block mb-2">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              placeholder="New password"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="w-full bg-[#1f2937] border border-gray-700 px-4 py-3 rounded-2xl outline-none focus:border-indigo-500"
            />

          </div>


          {/* BUTTON */}
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-2xl"
          >
            Update Password
          </button>

        </form>

      </div>


      {/* APP SETTINGS */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Preferences
        </h2>


        <div className="space-y-5">

          {/* THEME */}
          <div className="flex items-center justify-between bg-[#1f2937] p-5 rounded-2xl">

            <div>

              <h3 className="font-semibold">
                Dark Mode
              </h3>

              <p className="text-gray-400 text-sm">
                Currently enabled
              </p>

            </div>

            <button className="bg-indigo-600 px-5 py-2 rounded-xl">
              Active
            </button>

          </div>


          {/* NOTIFICATIONS */}
          <div className="flex items-center justify-between bg-[#1f2937] p-5 rounded-2xl">

            <div>

              <h3 className="font-semibold">
                Notifications
              </h3>

              <p className="text-gray-400 text-sm">
                Productivity reminders
              </p>

            </div>

            <button className="bg-gray-700 px-5 py-2 rounded-xl">
              Enabled
            </button>

          </div>

        </div>

      </div>


      {/* LOGOUT */}
      <div className="bg-[#111827] border border-red-900 rounded-3xl p-8">

        <h2 className="text-2xl font-bold text-red-400 mb-4">
          Danger Zone
        </h2>

        <p className="text-gray-400 mb-6">
          Logout from your account
        </p>


        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-2xl"
        >
          Logout
        </button>
      </div>
    </div>
  );
}