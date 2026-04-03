import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { isLoggedIn, logout } from './api/auth';
import LoginPage from './pages/LoginPage';
import CurrentTasksPage from './pages/CurrentTasksPage';
import PreviousTasksPage from './pages/PreviousTasksPage';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">Task Organizer</h1>
            <div className="flex items-center gap-2">
              <nav className="flex gap-1">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`
                  }
                >
                  Current
                </NavLink>
                <NavLink
                  to="/previous"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`
                  }
                >
                  Previous
                </NavLink>
              </nav>
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<CurrentTasksPage />} />
            <Route path="/previous" element={<PreviousTasksPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
