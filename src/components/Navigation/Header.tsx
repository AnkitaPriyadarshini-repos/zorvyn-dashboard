import React from "react";
import {
  Menu,
  X,
  Moon,
  Sun,
  Settings2,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import useDashboardStore from "../../store/dashboardStore";

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const userRole = useDashboardStore((state) => state.userRole);
  const setUserRole = useDashboardStore((state) => state.setUserRole);
  const darkMode = useDashboardStore((state) => state.darkMode);
  const setDarkMode = useDashboardStore((state) => state.setDarkMode);

  return (
    <header className="relative z-20 px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
      <div className="glass-panel mx-auto max-w-7xl rounded-[28px]">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="animate-glow flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1f6feb,#b85c38)] text-white shadow-lg shadow-orange-900/10">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--text-muted)]">
                Financial Studio
              </p>
              <h1 className="section-title text-xl font-semibold text-[color:var(--text)] sm:text-2xl">
                Zorvyn Ledger
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex items-center gap-2 rounded-2xl border border-[color:var(--surface-border)] bg-white/30 px-4 py-2 text-sm text-[color:var(--text-muted)] dark:bg-white/5">
              <ShieldCheck size={16} className="text-[color:var(--accent)]" />
              {userRole === "admin" ? "Admin access" : "Viewer mode"}
            </div>

            <label className="flex items-center gap-2 rounded-2xl border border-[color:var(--surface-border)] bg-white/30 px-4 py-2 text-sm text-[color:var(--text-muted)] dark:bg-white/5">
              <Settings2 size={16} className="text-[color:var(--accent)]" />
              <select
                value={userRole}
                onChange={(e) =>
                  setUserRole(e.target.value as "viewer" | "admin")
                }
                className="bg-transparent font-semibold text-[color:var(--text)] outline-none"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--surface-border)] bg-white/35 text-[color:var(--text)] transition hover:-translate-y-0.5 hover:bg-white/55 dark:bg-white/5 dark:hover:bg-white/10"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--surface-border)] bg-white/35 text-[color:var(--text)] transition hover:-translate-y-0.5 hover:bg-white/55 sm:hidden dark:bg-white/5 dark:hover:bg-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[color:var(--surface-border)] px-4 py-4 sm:hidden">
            <div className="space-y-3 rounded-3xl bg-white/25 p-4 dark:bg-white/5">
              <p className="text-sm font-medium text-[color:var(--text)]">
                Active role: {userRole === "admin" ? "Admin" : "Viewer"}
              </p>
              <label className="flex items-center justify-between gap-3 rounded-2xl border border-[color:var(--surface-border)] bg-white/40 px-4 py-3 text-sm dark:bg-white/5">
                <span className="text-[color:var(--text-muted)]">Workspace role</span>
                <select
                  value={userRole}
                  onChange={(e) =>
                    setUserRole(e.target.value as "viewer" | "admin")
                  }
                  className="bg-transparent font-semibold text-[color:var(--text)] outline-none"
                >
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
