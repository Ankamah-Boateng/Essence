import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import { About, Contact, Collections, NotFound } from './pages/InfoPages.jsx'
import { ACCOUNTS_ENABLED } from './data/site'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { ADMIN_PATH, ADMIN_DASHBOARD_PATH } from './lib/adminPath'

// Admin & account pages load on demand so shoppers don't download them.
const AdminLogin = lazy(() => import('./pages/AdminLogin.jsx'))
const UserLogin = lazy(() => import('./pages/UserLogin.jsx'))
const Account = lazy(() => import('./pages/Account.jsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))

export default function App() {
  return (
    <AuthProvider>
    <CartProvider>
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.85rem',
            borderRadius: '2px',
            padding: '12px 16px',
            color: '#242020',
          },
        }}
      />
      <Suspense fallback={null}>
      <Routes>
        {/* Storefront */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {ACCOUNTS_ENABLED && <Route path="/login" element={<UserLogin />} />}
          {ACCOUNTS_ENABLED && <Route path="/register" element={<UserLogin mode="register" />} />}
          {ACCOUNTS_ENABLED && <Route path="/account" element={<Account />} />}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Accounts & admin */}
        <Route path={ADMIN_PATH} element={<AdminLogin />} />
        <Route
          path={ADMIN_DASHBOARD_PATH}
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      </Suspense>
    </CartProvider>
    </AuthProvider>
  )
}
