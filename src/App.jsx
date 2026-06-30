import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ActivityProvider } from "./context/ActivityContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Awareness from "./pages/Awareness";
import Exercises from "./pages/Exercises";
import DietPlan from "./pages/DietPlan";
import Progress from "./pages/Progress";
import Dashboard from "./pages/Dashboard";
import Transformation from "./pages/Transformation";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  return (
    <AuthProvider>
      <ActivityProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/awareness" element={<Awareness />} />
                <Route path="/exercises" element={<Exercises />} />
                <Route path="/diet-plan" element={<DietPlan />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transformation" element={<Transformation />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ActivityProvider>
    </AuthProvider>
  );
}

export default App;
