import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import usePageTracking from "./hooks/usePageTracking";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./routes/ProtectedRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Projects from "./pages/Projects";
import Journal from "./pages/Journal";
import Pomodoro from "./pages/Pomodoro";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import DeveloperUniverseLandingPage from "./pages/DeveloperUniverseLandingPage";

import { AuthProvider } from "./context/AuthContext";


// TRACKING COMPONENT
function AppRoutes() {

  usePageTracking();

  return (
    <Routes>
      <Route path="/" element={<DeveloperUniverseLandingPage/>}/>
      {/* PUBLIC ROUTES */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />


      {/* PROTECTED ROUTES */}
      <Route
        element={
          <AuthProvider>
            <ProtectedRoute />
          </AuthProvider>
        }
      >

        <Route
          path="/dashboard"
          element={<DashboardLayout />}
        >

          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="habits"
            element={<Habits />}
          />

          <Route
            path="projects"
            element={<Projects />}
          />

          <Route
            path="journal"
            element={<Journal />}
          />

          <Route
            path="pomodoro"
            element={<Pomodoro />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>

      </Route>

    </Routes>
  );
}


function App() {

  return (
    <BrowserRouter>

      <AppRoutes />

    </BrowserRouter>
  );
}

export default App;