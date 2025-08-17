import React from "react";
import { MapPin, Phone, Mail, GraduationCap } from "lucide-react";

const Footer = ({ accentColor, setAccentColor }) => {
  const themeColors = [
    { name: "blue", color: "bg-blue-500", label: "Blue" },
    { name: "green", color: "bg-emerald-500", label: "Green" },
    { name: "lavender", color: "bg-violet-500", label: "Lavender" },
    { name: "amber", color: "bg-amber-500", label: "Amber" },
  ];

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
    <footer className={`${getBackgroundColor()} text-white`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-white" />
              <span className="font-serif text-2xl font-bold">
                QB365 Public School
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Nurturing young minds since 1985, we believe in holistic education
              that prepares students for a rapidly changing world while staying
              rooted in strong values and character development.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">
                  123 Education Street, Learning District, City 560001
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-300">
                  hello@harmonyacademy.edu.in
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a
                  href="/admissions"
                  className="hover:text-white transition-colors"
                >
                  Admissions
                </a>
              </li>
              <li>
                <a
                  href="/academy"
                  className="hover:text-white transition-colors"
                >
                  Academics
                </a>
              </li>
              <li>
                <a
                  href="/campus"
                  className="hover:text-white transition-colors"
                >
                  Facilities
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="hover:text-white transition-colors"
                >
                  Events
                </a>
              </li>
              <li>
                <a href="/join" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Background Colors</h3>
            <div className="flex space-x-2 mb-4">
              {themeColors.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setAccentColor(theme.name)}
                  className={`w-8 h-8 rounded-full ${
                    theme.color
                  } transition-transform duration-200 hover:scale-110 ${
                    accentColor === theme.name
                      ? "ring-2 ring-white ring-offset-2"
                      : ""
                  }`}
                  title={theme.label}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400">
              Choose your preferred background color theme
            </p>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2024 QB365 Public School. All rights reserved. | CBSE Affiliation
            No: 123456
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
