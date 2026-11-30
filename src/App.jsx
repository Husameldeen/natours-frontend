import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UserProvider } from "./context/userContext";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import TourPage from "./pages/TourPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import "./App.css";
import { Toaster } from "react-hot-toast";
import Account from "./pages/Account";
import AccountSettings from "./components/AccountSettings";
import MyBookings from "./components/MyBookings";

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/account"
                element={
                  <Account>
                    <AccountSettings />
                  </Account>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <Account>
                    <MyBookings />
                  </Account>
                }
              />
              <Route path="/:slug" element={<TourPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster
          toastOptions={{
            style: {
              padding: "16px",
              fontSize: "16px",
              fontWeight: "500",
            },
          }}
        />
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
