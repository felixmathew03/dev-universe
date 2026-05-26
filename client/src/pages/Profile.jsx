import { useEffect, useState } from "react";
import posthog from '../posthog';

import api from "../services/api";
import { logError } from "../utils/logError";

export default function Profile() {

  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");


  const fetchProfile = async () => {
    try {

      const res = await api.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        }
      );

      setUser(res.data);

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "profile/fetch"
      });
    }
  };


  useEffect(() => {
    fetchProfile();
  }, []);


  if (!user) {
    return (
      <div>
        Loading Profile...
      </div>
    );
  }


  return (
    <div className="space-y-10">

      {/* PROFILE HEADER */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10">

        <div className="flex flex-col md:flex-row items-center gap-8">

          <img
            src={user.avatar || "https://i.pravatar.cc/300"}
            alt="profile"
            className="w-36 h-36 rounded-full border-4 border-indigo-600"
          />


          <div>

            <h1 className="text-4xl font-bold">
              {user.username}
            </h1>

            <p className="text-gray-400 mt-2">
              {user.email}
            </p>


            <div className="flex gap-4 mt-6">

              <div className="bg-[#1f2937] px-5 py-3 rounded-2xl">
                <p className="text-gray-400 text-sm">
                  XP
                </p>

                <h2 className="text-2xl font-bold">
                  {user.xp}
                </h2>
              </div>


              <div className="bg-[#1f2937] px-5 py-3 rounded-2xl">
                <p className="text-gray-400 text-sm">
                  Level
                </p>

                <h2 className="text-2xl font-bold">
                  {user.level}
                </h2>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* BADGES */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Achievement Badges
        </h2>


        <div className="flex flex-wrap gap-4">

          {user.badges.length > 0 ? (

            user.badges.map((badge) => (
              <div
                key={badge}
                className="bg-indigo-600/20 text-indigo-400 px-5 py-3 rounded-2xl"
              >
                🏆 {badge}
              </div>
            ))

          ) : (

            <p className="text-gray-400">
              No badges unlocked yet.
            </p>

          )}

        </div>

      </div>


      {/* LEVEL PROGRESS */}
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Level Progress
        </h2>


        <div className="w-full bg-[#1f2937] rounded-full h-6 overflow-hidden">

          <div
            className="bg-indigo-600 h-full"
            style={{
              width: `${Math.min(
                (user.xp / 1000) * 100,
                100
              )}%`,
            }}
          />

        </div>


        <p className="text-gray-400 mt-4">
          {user.xp} / 1000 XP to max level
        </p>

      </div>
    </div>
  );
}