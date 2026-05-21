import { Outlet, Link } from "react-router-dom";
import { useAuthStore } from "@/store/auth-store";

export function AppLayout() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6" role="navigation" aria-label="Main navigation">
          <Link to="/products" className="text-xl font-bold">
            Product Dashboard
          </Link>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-3">
                <span className="hidden text-sm text-gray-500 sm:inline">
                  {user.username}
                </span>
                <button
                  onClick={logout}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700"
                  aria-label="Log out"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
