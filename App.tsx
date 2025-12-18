import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ReportPage from './components/ReportPage';
import { AuthResponse, ReportType } from './types';
import { Menu, User, LogOut } from 'lucide-react';

const App: React.FC = () => {
  // Auth State
  const [token, setToken] = useState<AuthResponse | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // App State
  const [currentReport, setCurrentReport] = useState<ReportType>('contQuay');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);

    // Simulated API Call
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        const fakeToken: AuthResponse = {
          access_token: "mock-token-xyz-123",
          token_type: "bearer",
          expires_in: 86399,
          ".issued": new Date().toISOString(),
          ".expires": new Date(Date.now() + 86399000).toISOString()
        };
        setToken(fakeToken);
      } else {
        setAuthError("Invalid username or password (try admin/admin)");
      }
      setIsLoggingIn(false);
    }, 1000);
  };

  const handleLogout = () => {
    setToken(null);
    setUsername('');
    setPassword('');
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-blue-600 p-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">VIMC Portal</h1>
            <p className="text-blue-100">Logistics Data & Reporting</p>
          </div>
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter password"
                />
              </div>

              {authError && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex justify-center"
              >
                {isLoggingIn ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : 'Sign In'}
              </button>
            </form>
            <div className="mt-6 text-center text-xs text-gray-400">
              Authorized personnel only.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900 font-sans">
      
      <Sidebar 
        currentReport={currentReport} 
        onSelectReport={(r) => {
            setCurrentReport(r);
            setSidebarOpen(false);
        }}
        isOpen={sidebarOpen}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        {/* Header */}
        <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-10">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
          >
            <Menu size={24} />
          </button>

          <div className="hidden lg:block text-sm text-gray-500">
            Token Expires: <span className="font-mono text-gray-700">{new Date(token[".expires"]).toLocaleTimeString()}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-100 py-1.5 px-3 rounded-full">
              <User size={16} />
              <span>{username}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-gray-50/50">
          <ReportPage 
            type={currentReport} 
            token={token.access_token} 
          />
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;