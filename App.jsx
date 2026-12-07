import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";

export default function App() {
  // Persisted preferences live here so every page shares them.
  const [unit, setUnit] = useLocalStorage("weather-unit", "C");
  const [theme, setTheme] = useLocalStorage("weather-theme", "light");

  return (
    <div className="app" data-theme={theme}>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
      />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home unit={unit} setUnit={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </div>
  );
}
