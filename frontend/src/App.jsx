import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import Feed from './pages/Feed';
import PropertyDetails from './pages/PropertyDetails';
import MyListings from './pages/MyListings';
import CreateListing from './pages/CreateListing';
import EditListing from './pages/EditListing';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Auth Route (doesn't use Layout header/footer) */}
          <Route path="/login" element={<Login />} />

          {/* Public Views wrapped in Layout */}
          <Route
            path="/feed"
            element={
              <Layout>
                <Feed />
              </Layout>
            }
          />
          <Route
            path="/property/:id"
            element={
              <Layout>
                <PropertyDetails />
              </Layout>
            }
          />

          {/* Protected Views wrapped in Layout & ProtectedRoute */}
          <Route
            path="/my-listings"
            element={
              <ProtectedRoute>
                <Layout>
                  <MyListings />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-listing"
            element={
              <ProtectedRoute>
                <Layout>
                  <CreateListing />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-listing/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <EditListing />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Fallback routing */}
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="*" element={<Navigate to="/feed" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
