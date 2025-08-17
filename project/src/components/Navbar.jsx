import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";

const Navbar = ({ accentColor }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/begin", label: "Our Story" },
    { path: "/tribe", label: "Community" },
    { path: "/academy", label: "Academics" },
    { path: "/admissions", label: "Admissions" },
    { path: "/campus", label: "Campus" },
    { path: "/events", label: "Events" },
    { path: "/join", label: "Careers" },
    { path: "/connect", label: "Connect" },
  ];

  const getAccentColor = () => {
    const colors = {
      blue: "text-white",
      green: "text-white",
      lavender: "text-white",
      amber: "text-white",
    };
    return colors[accentColor] || colors.blue;
  };

  const getBackgroundColor = () => {
    const colors = {
      blue: "bg-blue-500",
      green: "bg-emerald-500",
      lavender: "bg-violet-500",
      amber: "bg-amber-500",
    };
    return colors[accentColor] || colors.blue;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? `${getBackgroundColor()} shadow-lg` : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <GraduationCap
              className={`h-8 w-8 ${
                isScrolled ? "text-white" : "text-gray-900"
              }`}
            />
            <span
              className={`font-serif text-xl font-bold ${
                isScrolled ? "text-white" : "text-gray-900"
              }`}
            >
              QB365 Public School
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative font-medium transition-colors duration-300 ${
                  location.pathname === item.path
                    ? isScrolled
                      ? "text-white"
                      : "text-gray-900"
                    : isScrolled
                    ? "text-gray-200 hover:text-white"
                    : "text-gray-700 hover:text-gray-900"
                } group`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                    isScrolled ? "bg-white" : "bg-gray-900"
                  } transition-all duration-300 group-hover:w-full ${
                    location.pathname === item.path ? "w-full" : ""
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${
              isScrolled ? "text-white" : "text-gray-900"
            }`}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div
            className={`md:hidden ${getBackgroundColor()} border-t border-white border-opacity-20`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
                    location.pathname === item.path
                      ? "text-white"
                      : "text-gray-200 hover:text-white"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
