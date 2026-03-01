import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeProvider } from "./hooks/theme-provider";
import AppRoutes from "./routes/AppRoutes";
import useAuthStore from "./store/authStore";

const App = () => {
  const { initializeAuth, isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    // Initialize authentication state on app load
    initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Toaster
        theme="light"
        position="top-right"
        richColors
        toastOptions={{
          style: { zIndex: 99999 },
        }}
      />
      <ThemeProvider defaultTheme="dark">
        <AppRoutes />
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
