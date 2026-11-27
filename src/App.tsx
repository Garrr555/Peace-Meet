import { Route, Routes } from "react-router";
import PublicRoute from "./guard/PublicRoute";
import ProtectedRoute from "./guard/ProtectedRoute";
import LoginLanding from "./pages/auth/LoginLanding";
import LoginForm from "./components/auth/LoginForm";
import Layout from "./pages/Layout";
import RegisterForm from "./components/auth/RegisterForm";

function App() {
  return (
    <>
      <Routes>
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
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<LoginForm />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
