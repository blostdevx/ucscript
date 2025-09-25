import Dashboard from '../Dashboard';
import type { WriteupData } from '@/data/writeups';

export default function DashboardExample() {
  const handleLogout = () => {
    console.log('Logout triggered');
  };

  const handleViewWriteup = (writeup: WriteupData) => {
    console.log('View writeup:', writeup.title);
  };

  const handleToggleTheme = () => {
    console.log('Toggle theme triggered');
  };

  return (
    <Dashboard 
      onLogout={handleLogout}
      onViewWriteup={handleViewWriteup}
      isDarkMode={true}
      onToggleTheme={handleToggleTheme}
    />
  );
}