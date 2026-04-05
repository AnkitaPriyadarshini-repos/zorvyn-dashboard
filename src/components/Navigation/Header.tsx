import React from "react";
import {
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  Settings,
  BarChart3,
} from "lucide-react";
import useDashboardStore from "../../store/dashboardStore";

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const { userRole, setUserRole, darkMode, setDarkMode } = useDashboardStore();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-900 dark:to-purple-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <BarChart3 className="text-white" size={24} />
            </div>
            <h1 className="text-white font-bold text-xl hidden sm:block">
              Finance Dashboard
            </h1>
          </div>

          {/* Center - Role Selector */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <Settings size={18} className="text-white" />
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as "viewer" | "admin")}
                className="bg-transparent text-white font-medium outline-none cursor-pointer text-sm"
              >
                <option
                  value="viewer"
                  className="bg-gray-900 text-white"
                >
                  👁️ Viewer
                </option>
                <option
                  value="admin"
                  className="bg-gray-900 text-white"
                >
                  ⚙️ Admin
                </option>
              </select>
            </div>
          </div>

          {/* Right - Theme Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun size={20} className="text-yellow-300" />
              ) : (
                <Moon size={20} className="text-white" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition duration-200"
            >
              {mobileMenuOpen ? (
                <X size={24} className="text-white" />
              ) : (
                <Menu size={24} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-blue-700 dark:bg-blue-950 border-t border-blue-500">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <p className="text-white text-sm font-medium">Current Role: {userRole === 'admin' ? '⚙️ Admin' : '👁️ Viewer'}</p>
            <p className="text-blue-100 text-xs">Switch roles using the dropdown above</p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
