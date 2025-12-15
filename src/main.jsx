import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./context/AuthContext/AuthProvider/AuthProvider.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import router from "./Rotues/Routes.jsx";
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
   <>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer />
      {/* icons  */}
    </AuthProvider>
  </>
  // </StrictMode>
);
