import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import LandingPage from './features/landing/LandingPage';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Manicure from './pages/Manicure';
import OrderSuccess from './pages/OrderSuccess';
import ServiceCatalog from './pages/ServiceCatalog';
import './scss/app.scss';

const Cart = lazy(() => import('./pages/Cart'));
const FullProduct = lazy(() => import('./pages/FullProduct'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader: React.FC = () => (
  <div className="page-loader" role="status">
    Загружаем страницу…
  </div>
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="home" element={<Home />} />
          <Route path="service-catalog" element={<ServiceCatalog />} />
          <Route path="service-catalog/manicure" element={<Manicure />} />
          <Route
            path="catalog"
            element={<Navigate to="/service-catalog" replace />}
          />
          <Route path="order-success" element={<OrderSuccess />} />
          <Route path="cart" element={<Cart />} />
          <Route path="product/:id" element={<FullProduct />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
