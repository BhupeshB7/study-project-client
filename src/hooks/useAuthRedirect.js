import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const useAuthRedirect = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      // If user is already authenticated and on login/register page, redirect to profile
      const currentPath = window.location.pathname;
      if (currentPath === '/login' || currentPath === '/register') {
        navigate('/admin/services', { replace: true });
      }
    }
  }, [isAuthenticated, user, isLoading, navigate]);

  return { isAuthenticated, user, isLoading };
};

export default useAuthRedirect;
