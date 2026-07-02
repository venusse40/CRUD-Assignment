import { Routes, Route, Navigate } from "react-router-dom";
import VerifyEmail from "./pages/VerifyEmail";
import Navbar from "./components/Navbar";
import StoryList from "./pages/StoryList";
import AddStory from "./pages/AddStory";
import EditStory from "./pages/EditStory";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
}

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={
          <ProtectedRoute><StoryList /></ProtectedRoute>
        } />
        <Route path="/add" element={
          <ProtectedRoute><AddStory /></ProtectedRoute>
        } />
        <Route path="/edit/:id" element={
          <ProtectedRoute><EditStory /></ProtectedRoute>
        } />
        <Route path="/verify-email" element={<VerifyEmail />
      } />
      </Routes>
    </div>
  );
}

export default App;