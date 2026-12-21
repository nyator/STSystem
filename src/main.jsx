import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/themeContext";
import { AuthProvider } from "./context/authContext";
import "./index.css";
import SideBar from "./Layouts/SideBar";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <SideBar />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          className: "!text-sm !rounded-xl dark:!bg-gray-900 dark:!text-gray-100",
        }}
      />
    </QueryClientProvider>
  </StrictMode>,
);
