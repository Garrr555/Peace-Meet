import { Navigate, Route, Routes } from "react-router";
import PublicRoute from "./guard/PublicRoute";
import ProtectedRoute from "./guard/ProtectedRoute";
import LoginLanding from "./pages/auth/LoginLanding";
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import Dashboard from "./pages/Dashboard";
import Sessions from "./pages/Sessions";
import Pricing from "./pages/Pricing";
import MeetingRoom from "./pages/MeetingRoom";
import ProtectedLayout from "./pages/ProtectedLayout";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Public */}
        <Route element={<PublicRoute />}>
          <Route path="/portal" element={<LoginLanding />} />
          <Route
            path="/login"
            element={
              <LoginForm
                role="admin"
                title="Login Portal"
                subtitle="Sign in to manage the meeting"
              />
            }
          />
          <Route
            path="/register"
            element={
              <RegisterForm
                role="employee"
                title="Register Portal"
                subtitle="Sign Up to create your account"
              />
            }
          />
        </Route>

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/pricing" element={<Pricing />} />
          </Route>
          <Route path="/meeting/:meetingId" element={<MeetingRoom />} />
        </Route>

        {/* Other Routes */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;
