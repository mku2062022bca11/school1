import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Begin from "./pages/Begin";
import Tribe from "./pages/Tribe";
import Academy from "./pages/Academy";
import Admissions from "./pages/Admissions";
import Campus from "./pages/Campus";
import Events from "./pages/Events";
import Join from "./pages/Join";
import Connect from "./pages/Connect";

function App() {
  const [accentColor, setAccentColor] = useState("blue");

  const colorSchemes = {
    blue: {
      main: "#3B82F6",
      light: "#EFF6FF",
      hover: "#2563EB",
    },
    green: {
      main: "#10B981",
      light: "#ECFDF5",
      hover: "#059669",
    },
    lavender: {
      main: "#8B5CF6",
      light: "#F5F3FF",
      hover: "#7C3AED",
    },
    amber: {
      main: "#F59E0B",
      light: "#FFFBEB",
      hover: "#D97706",
    },
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("accentColor");
    if (savedTheme && colorSchemes[savedTheme]) {
      setAccentColor(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("accentColor", accentColor);
    const currentScheme = colorSchemes[accentColor];

    document.documentElement.style.setProperty(
      "--accent-color",
      currentScheme.main
    );
    document.documentElement.style.setProperty(
      "--accent-light",
      currentScheme.light
    );
    document.documentElement.style.setProperty(
      "--accent-hover",
      currentScheme.hover
    );
  }, [accentColor]);

  return (
    <Router>
      <div className="App">
        <Navbar accentColor={accentColor} />
        <Routes>
          <Route path="/" element={<Begin accentColor={accentColor} />} />
          <Route path="/begin" element={<Begin accentColor={accentColor} />} />
          <Route path="/tribe" element={<Tribe accentColor={accentColor} />} />
          <Route
            path="/academy"
            element={<Academy accentColor={accentColor} />}
          />
          <Route
            path="/admissions"
            element={<Admissions accentColor={accentColor} />}
          />
          <Route
            path="/campus"
            element={<Campus accentColor={accentColor} />}
          />
          <Route
            path="/events"
            element={<Events accentColor={accentColor} />}
          />
          <Route path="/join" element={<Join accentColor={accentColor} />} />
          <Route
            path="/connect"
            element={<Connect accentColor={accentColor} />}
          />
        </Routes>
        <Footer
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          colorSchemes={colorSchemes}
        />
      </div>
    </Router>
  );
}

export default App;
