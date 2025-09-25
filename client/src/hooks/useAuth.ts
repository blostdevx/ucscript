import { useState, useEffect } from 'react';

// TODO: Replace with actual password hash when deploying
const CORRECT_PASSWORD_HASH = 'cybersec2024'; // This will be configurable

interface AuthState {
  isAuthenticated: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): AuthState {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // TODO: remove sessionStorage for pure static deployment
    const authToken = sessionStorage.getItem('cybersec-auth');
    if (authToken === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // TODO: implement proper password hashing for production
    // For demo purposes, using simple comparison
    if (password === CORRECT_PASSWORD_HASH) {
      setIsAuthenticated(true);
      // TODO: remove sessionStorage for pure static deployment
      sessionStorage.setItem('cybersec-auth', 'authenticated');
      setIsLoading(false);
      return true;
    } else {
      setError('Contraseña incorrecta. Verifica e intenta nuevamente.');
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setError(null);
    // TODO: remove sessionStorage for pure static deployment
    sessionStorage.removeItem('cybersec-auth');
  };

  return {
    isAuthenticated,
    login,
    logout,
    isLoading,
    error
  };
}