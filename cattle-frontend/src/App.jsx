import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import PrivateRoute from './routes/PrivateRoute';
import SplashScreen from './components/SplashScreen';

// Auth pages
import SignUp         from './pages/SignUp';
import OtpVerify      from './pages/OtpVerify';
import SignIn         from './pages/SignIn';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword  from './pages/ResetPassword';

// Profile
import Profile        from './pages/Profile';

// Seller pages
import SellerDashboard from './pages/seller/SellerDashboard';
import UploadImage     from './pages/seller/UploadImage';

// Buyer pages
import BuyerDashboard  from './pages/buyer/BuyerDashboard';
import ListingDetail   from './pages/buyer/ListingDetail';

// Misc
import Unauthorized from './pages/Unauthorized';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <ThemeProvider>
      <>
        {!splashDone && (
          <SplashScreen onComplete={() => setSplashDone(true)} />
        )}
        <div className={`transition-opacity duration-500
                         ${splashDone ? 'opacity-100' : 'opacity-0'}`}>
          <AuthProvider>
            <BrowserRouter>
              <Toaster
                position="top-right"
                toastOptions={{
                  className: 'dark:bg-gray-800 dark:text-white',
                  style: { borderRadius: '12px' },
                }}
              />
              <Routes>
                <Route path="/"                element={<Navigate to="/signin" />} />
                <Route path="/signup"          element={<SignUp />} />
                <Route path="/verify-otp"      element={<OtpVerify />} />
                <Route path="/signin"          element={<SignIn />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password"  element={<ResetPassword />} />
                <Route path="/unauthorized"    element={<Unauthorized />} />

                <Route path="/profile" element={
                  <PrivateRoute><Profile /></PrivateRoute>
                }/>
                <Route path="/seller/dashboard" element={
                  <PrivateRoute role="SELLER"><SellerDashboard /></PrivateRoute>
                }/>
                <Route path="/seller/upload" element={
                  <PrivateRoute role="SELLER"><UploadImage /></PrivateRoute>
                }/>
                <Route path="/buyer/dashboard" element={
                  <PrivateRoute role="BUYER"><BuyerDashboard /></PrivateRoute>
                }/>
                <Route path="/buyer/listings/:id" element={
                  <PrivateRoute role="BUYER"><ListingDetail /></PrivateRoute>
                }/>
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </div>
      </>
    </ThemeProvider>
  );
}