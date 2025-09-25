import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "@/components/LoginForm";
import Dashboard from "@/components/Dashboard";
import WriteupViewer from "@/components/WriteupViewer";
import type { WriteupData } from "@/data/writeups";

type AppView = 'login' | 'dashboard' | 'writeup';

function AppContent() {
  const { isAuthenticated, login, logout, isLoading, error } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [selectedWriteup, setSelectedWriteup] = useState<WriteupData | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setCurrentView('login');
    } else {
      setCurrentView('dashboard');
    }
  }, [isAuthenticated]);

  const handleLogin = async (password: string) => {
    const success = await login(password);
    if (success) {
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentView('login');
    setSelectedWriteup(null);
  };

  const handleViewWriteup = (writeup: WriteupData) => {
    setSelectedWriteup(writeup);
    setCurrentView('writeup');
  };

  const handleBackToDashboard = () => {
    setSelectedWriteup(null);
    setCurrentView('dashboard');
  };

  const handleToggleTheme = () => {
    toggleTheme();
  };

  // Show login if not authenticated
  if (!isAuthenticated || currentView === 'login') {
    return (
      <LoginForm
        onLogin={handleLogin}
        error={error || undefined}
        isLoading={isLoading}
      />
    );
  }

  // Show writeup viewer
  if (currentView === 'writeup' && selectedWriteup) {
    return (
      <WriteupViewer
        writeup={selectedWriteup}
        onBack={handleBackToDashboard}
      />
    );
  }

  // Show dashboard (default authenticated view)
  return (
    <Dashboard
      onLogout={handleLogout}
      onViewWriteup={handleViewWriteup}
      isDarkMode={theme === 'dark'}
      onToggleTheme={handleToggleTheme}
    />
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AppContent />
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
