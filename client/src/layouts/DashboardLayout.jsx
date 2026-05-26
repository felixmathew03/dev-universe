import { Outlet, NavLink } from "react-router-dom";

import {
  useState,
  useEffect,
  useContext,
} from "react";

import api from "../services/api";

import { AuthContext } from "../context/AuthContext";

import * as Sentry from "@sentry/react";

import {
  LayoutDashboard,
  Flame,
  FolderKanban,
  NotebookPen,
  TimerReset,
  User,
  Settings,
  Menu,
  X,
} from "lucide-react";


const navItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Habits",
    icon: Flame,
    path: "/dashboard/habits",
  },
  {
    name: "Projects",
    icon: FolderKanban,
    path: "/dashboard/projects",
  },
  {
    name: "Journal",
    icon: NotebookPen,
    path: "/dashboard/journal",
  },
  {
    name: "Pomodoro",
    icon: TimerReset,
    path: "/dashboard/pomodoro",
  },
  {
    name: "Profile",
    icon: User,
    path: "/dashboard/profile",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/dashboard/settings",
  },
];

export default function DashboardLayout() {

  const { avatar } =
    useContext(AuthContext);

  const [profile, setProfile] =
    useState(null);

  const [sidebarOpen, setSidebarOpen] =
    useState(false);


  const getProfile = () => {

    const token =
      localStorage.getItem("token");

    api.get("/auth/profile", {
      headers: {
        Authorization:
          `Bearer ${token}`,
      },
    })
      .then((response) => {

        setProfile(response.data);

      })
      .catch((error) => {

        Sentry.captureException(error);

        console.error(
          "Error fetching profile:",
          error
        );
      });
  };


  useEffect(() => {

    getProfile();

  }, []);


  return (
    <div className="min-h-screen bg-[#0b0f19] text-white flex">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}


      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static top-0 left-0 z-50
          h-screen w-72 bg-[#111827]
          border-r border-gray-800 p-6
          flex flex-col
          transform transition-transform duration-300

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >

        {/* MOBILE CLOSE */}
        <div className="flex items-center justify-between mb-10">

          <h1 className="text-3xl font-bold tracking-wide">
            Dev Universe
          </h1>

          <button
            className="md:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          >
            <X size={28} />
          </button>

        </div>


        {/* NAVIGATION */}
        <nav className="flex flex-col gap-3">

          {navItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/dashboard"}

                onClick={() =>
                  setSidebarOpen(false)
                }

                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                  ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-gray-800 text-gray-300"
                  }`
                }
              >

                <Icon size={20} />

                <span>{item.name}</span>

              </NavLink>
            );
          })}

        </nav>


        {/* FOOTER CARD */}
        <div className="mt-auto">

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-2xl">

            <h2 className="font-semibold mb-1">
              Level 12 Developer
            </h2>

            <p className="text-sm text-gray-200">
              Keep pushing your streak
            </p>

          </div>

        </div>

      </aside>


      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col w-full">

        {/* NAVBAR */}
        <header className="h-20 border-b border-gray-800 bg-[#111827]/60 backdrop-blur-lg flex items-center justify-between px-4 md:px-8">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* HAMBURGER */}
            <button
              className="md:hidden"
              onClick={() =>
                setSidebarOpen(true)
              }
            >
              <Menu size={30} />
            </button>

            <h2 className="text-xl md:text-2xl font-semibold">
              Dashboard
            </h2>

          </div>


          {/* RIGHT */}
          <div className="flex items-center gap-4">

            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search..."
              className="
                hidden sm:block
                bg-[#1f2937]
                px-4 py-2
                rounded-xl
                outline-none
                text-sm
              "
            />

            {/* AVATAR */}
            <img
              src={avatar}
              alt="profile"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-indigo-500"
            />

          </div>

        </header>


        {/* CONTENT */}
        <main className="p-4 md:p-8 flex-1 overflow-y-auto">

          <Outlet />

        </main>

      </div>

    </div>
  );
}