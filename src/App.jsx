import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ListingProvider } from './context/ListingContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import WishlistDrawer from './components/WishlistDrawer';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import PostAd from './pages/PostAd';
import Membership from './pages/Membership';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import NotFound from './pages/NotFound';

function AdminRoute({ children }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/login" replace />;
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" state={{ from: '/post-ad' }} replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ListingProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Navbar />
            <WishlistDrawer />
            <main className="min-h-screen pt-28 md:pt-24 pb-24 md:pb-0">
              <Routes>
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<Home />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/membership" element={<Membership />} />
                <Route
                  path="/post-ad"
                  element={
                    <ProtectedRoute>
                      <PostAd />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <MobileBottomNav />
          </BrowserRouter>
        </ListingProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
